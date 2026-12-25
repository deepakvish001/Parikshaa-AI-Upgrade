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
// Write the class TurnLine here.
class TurnLine {
public:
    TurnLine(int k, int m) {}
    void work(int cabin, const function<void(int)>& ring) {}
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
    int q;
    cin >> q;
    while (q--) {
        int k, m;
        cin >> k >> m;
        TurnLine line(k, m);
        mutex logLock;
        string log;
        vector<thread> cabins;
        for (int c = k - 1; c >= 0; c--) {
            cabins.emplace_back([&, c] {
                line.work(c, [&, c](int t) {
                    if (t % 3 == 1) this_thread::sleep_for(chrono::milliseconds(1));
                    lock_guard<mutex> l(logLock);
                    if (!log.empty()) log += ' ';
                    log += to_string(t) + ':' + to_string(c);
                });
            });
            // give each cabin time to start waiting
            this_thread::sleep_for(chrono::milliseconds(2));
        }
        for (thread& t : cabins) t.join();
        cout << log << '\n';
    }
    return 0;
}
