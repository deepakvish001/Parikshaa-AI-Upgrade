#include <atomic>
#include <chrono>
#include <condition_variable>
#include <cstdio>
#include <cstdlib>
#include <functional>
#include <iostream>
#include <mutex>
#include <queue>
#include <string>
#include <thread>
#include <vector>
using namespace std;
class CrewBarrier {
    const int need;
    int here = 0;
    long long round = 0;
    mutex m;
    condition_variable cv;

public:
    CrewBarrier(int k) : need(k) {}
    bool arrive() {
        unique_lock<mutex> l(m);
        long long mine = round;
        if (++here == need) {
            here = 0;
            round++;
            cv.notify_one();
            return true;
        }
        cv.wait(l, [&] { return round != mine; });
        return false;
    }
};

struct Watchdog {
    mutex m;
    condition_variable cv;
    bool done = false;
    thread t;
    Watchdog() : t([this] {
        unique_lock<mutex> l(m);
        if (!cv.wait_for(l, chrono::milliseconds(1200), [this] { return done; })) {
            fputs("STUCK\n", stdout);
            fflush(stdout);
            _Exit(0);
        }
    }) {}
    ~Watchdog() {
        {
            lock_guard<mutex> l(m);
            done = true;
        }
        cv.notify_all();
        t.join();
    }
};

int main() {
    Watchdog watchdog;
    int k, r;
    cin >> k >> r;
    vector<long long> w(k);
    for (long long& x : w) cin >> x;
    CrewBarrier barrier(k);
    vector<atomic<int>> came(r + 1), leaders(r + 1), early(r + 1);
    vector<atomic<long long>> board(r + 1), written(r + 1);
    vector<thread> crew;
    for (int id = 0; id < k; id++) {
        crew.emplace_back([&, id] {
            for (int i = 1; i <= r; i++) {
                // one worker is late in each of the first rounds
                if (i <= 24 && i % k == id) this_thread::sleep_for(chrono::milliseconds(2));
                board[i] += w[id] + i;
                came[i]++;
                bool leader = barrier.arrive();
                if (came[i] != k) early[i] = 1;
                if (leader) {
                    leaders[i]++;
                    written[i] = board[i].load();
                }
            }
        });
    }
    for (thread& t : crew) t.join();
    for (int i = 1; i <= r; i++) {
        if (early[i])
            cout << "EARLY\n";
        else if (leaders[i] != 1)
            cout << "LEADERS\n";
        else
            cout << written[i] << '\n';
    }
    return 0;
}
