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
#include <functional>
using namespace std;

struct OutOfStock : std::runtime_error {
    int missing;
    explicit OutOfStock(int m) : std::runtime_error("out of stock"), missing(m) {}
};
using Work = std::function<long long(int, long long)>;

void desk(future<long long> before, promise<long long> after, int id, Work work) {
    try {
        long long x = before.get();
        after.set_value(work(id, x));
    } catch (const exception& e) {
        after.set_exception(make_exception_ptr(e));
    } catch (...) {
        after.set_exception(current_exception());
    }
}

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
    int q;
    cin >> q;
    while (q--) {
        long long x;
        int k;
        cin >> x >> k;
        vector<pair<int, int>> plan(k);
        for (auto& p : plan) cin >> p.first >> p.second;
        atomic<int> calls{0};
        Work work = [&](int id, long long total) -> long long {
            calls++;
            int c = plan[id].first, v = plan[id].second;
            if (c == 1) throw OutOfStock(v);
            if (c == 2) throw runtime_error("E" + to_string(v));
            if (c == 3) throw invalid_argument("E" + to_string(v));
            if (c == 4) throw v;
            return total + v;
        };
        vector<promise<long long>> pipe(k + 1);
        vector<future<long long>> ends;
        for (auto& p : pipe) ends.push_back(p.get_future());
        vector<thread> desks;
        for (int i = k - 1; i >= 0; i--) desks.emplace_back(desk, move(ends[i]), move(pipe[i + 1]), i, work);
        pipe[0].set_value(x);
        string line;
        try {
            line = "total " + to_string(ends[k].get());
        } catch (const OutOfStock& e) {
            line = "out " + to_string(e.missing);
        } catch (const invalid_argument& e) {
            line = string("argument ") + e.what();
        } catch (const runtime_error& e) {
            line = string("runtime ") + e.what();
        } catch (int code) {
            line = "code " + to_string(code);
        } catch (const future_error&) {
            line = "broken";
        } catch (const exception& e) {
            line = string("other ") + e.what();
        }
        for (auto& t : desks) t.join();
        cout << line << ' ' << calls.load() << '\n';
    }
    return 0;
}
