#include <atomic>
#include <chrono>
#include <condition_variable>
#include <cstdio>
#include <cstdlib>
#include <future>
#include <iostream>
#include <mutex>
#include <stdexcept>
#include <string>
#include <thread>
#include <vector>
#include <algorithm>
#include <memory>
using namespace std;

struct Loader {
    std::mutex m;
    std::condition_variable cv;
    std::vector<int> price, fails, wanted, inside;
    int calls = 0;
    int load(int shop) {
        std::unique_lock<std::mutex> lk(m);
        calls++;
        bool fail = fails[shop] > 0;
        if (fail) fails[shop]--;
        inside[shop]++;
        cv.notify_all();
        if (wanted[shop] > 1) cv.wait_for(lk, std::chrono::milliseconds(25), [&] { return inside[shop] > 1; });
        inside[shop]--;
        if (fail) throw std::runtime_error("network down");
        return price[shop];
    }
};

class PriceBook {
    Loader& loader;
    unique_ptr<once_flag[]> flags;
    vector<int> known;

public:
    PriceBook(int n, Loader& loader) : loader(loader), flags(new once_flag[n]), known(n, 0) {}
    int price(int shop) {
        call_once(flags[shop], [&] {
            try {
                known[shop] = loader.load(shop);
            } catch (const runtime_error&) {
                known[shop] = 0;
            }
        });
        return known[shop];
    }
};

struct Watchdog {
    std::mutex m;
    std::condition_variable cv;
    bool done = false;
    std::thread t;
    Watchdog() : t([this] {
        std::unique_lock<std::mutex> lk(m);
        if (!cv.wait_for(lk, std::chrono::milliseconds(1700), [this] { return done; })) {
            std::fputs("STUCK\n", stdout);
            std::fflush(stdout);
            std::_Exit(0);
        }
    }) {}
    ~Watchdog() {
        {
            std::lock_guard<std::mutex> lk(m);
            done = true;
        }
        cv.notify_all();
        t.join();
    }
};

int main() {
    Watchdog guard;
    int n, t;
    cin >> n >> t;
    Loader loader;
    loader.price.resize(n);
    loader.fails.resize(n);
    loader.inside.assign(n, 0);
    for (int& x : loader.price) cin >> x;
    for (int& x : loader.fails) cin >> x;
    auto book = make_unique<PriceBook>(n, loader);
    while (t--) {
        int k;
        cin >> k;
        if (k == 0) {
            book = make_unique<PriceBook>(n, loader);
            continue;
        }
        vector<int> ask(k);
        loader.wanted.assign(n, 0);
        for (int& s : ask) {
            cin >> s;
            loader.wanted[s]++;
        }
        atomic<long long> total{0};
        atomic<int> errors{0};
        atomic<bool> go{false};
        vector<thread> people;
        for (int i = 0; i < k; i++)
            people.emplace_back([&, i] {
                while (!go.load()) this_thread::yield();
                try {
                    total += book->price(ask[i]);
                } catch (const runtime_error&) {
                    errors++;
                }
            });
        go = true;
        for (auto& p : people) p.join();
        cout << total.load() << ' ' << errors.load() << ' ' << loader.calls << '\n';
    }
    return 0;
}
