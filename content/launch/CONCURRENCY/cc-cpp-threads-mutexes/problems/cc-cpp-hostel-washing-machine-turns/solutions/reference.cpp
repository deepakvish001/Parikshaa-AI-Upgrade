#include <algorithm>
#include <atomic>
#include <chrono>
#include <condition_variable>
#include <cstdio>
#include <cstdlib>
#include <deque>
#include <functional>
#include <iostream>
#include <mutex>
#include <set>
#include <thread>
#include <vector>
using namespace std;

// Ends a stuck run by itself.
struct Watchdog {
    mutex m;
    condition_variable cv;
    bool done = false;
    thread t;
    Watchdog() {
        t = thread([this] {
            unique_lock<mutex> l(m);
            if (!cv.wait_for(l, chrono::milliseconds(1200), [this] { return done; })) {
                fputs("STUCK\n", stdout);
                fflush(stdout);
                std::_Exit(0);
            }
        });
    }
    ~Watchdog() {
        {
            lock_guard<mutex> l(m);
            done = true;
        }
        cv.notify_all();
        t.join();
    }
};

inline void nap() { this_thread::sleep_for(chrono::microseconds(100)); }

// CondVar works like std::condition_variable. The test program can also see who sleeps on it.
class CondVar;
mutex bellListLock;
vector<CondVar*> bells;

class CondVar {
    struct Sleeper { bool go = false; };
    mutex m;
    condition_variable c;
    deque<Sleeper*> q;

public:
    CondVar() {
        lock_guard<mutex> g(bellListLock);
        bells.push_back(this);
    }
    ~CondVar() {
        lock_guard<mutex> g(bellListLock);
        bells.erase(remove(bells.begin(), bells.end(), this), bells.end());
    }
    void wait(unique_lock<mutex>& lk) {
        Sleeper s;
        {
            lock_guard<mutex> g(m);
            q.push_back(&s);
        }
        lk.unlock();
        {
            unique_lock<mutex> g(m);
            c.wait(g, [&] { return s.go; });
        }
        lk.lock();
    }
    template <class Pred>
    void wait(unique_lock<mutex>& lk, Pred ready) {
        while (!ready()) wait(lk);
    }
    void notify_one() {
        lock_guard<mutex> g(m);
        if (q.empty()) return;
        q.front()->go = true;
        q.pop_front();
        c.notify_all();
    }
    void notify_all() {
        lock_guard<mutex> g(m);
        for (Sleeper* s : q) s->go = true;
        q.clear();
        c.notify_all();
    }
    int sleepers() {
        lock_guard<mutex> g(m);
        return (int)q.size();
    }
};

int sleepingNow() {
    lock_guard<mutex> g(bellListLock);
    int total = 0;
    for (CondVar* b : bells) total += b->sleepers();
    return total;
}

class LaundryRoom {
    mutex m;
    CondVar freed;
    vector<int> idle;

public:
    LaundryRoom(int machines) {
        for (int i = 0; i < machines; i++) idle.push_back(i);
    }
    void wash(const function<void(int)>& run) {
        unique_lock<mutex> held(m);
        freed.wait(held, [&] { return !idle.empty(); });
        int machine = idle.back();
        idle.pop_back();
        held.unlock();
        run(machine);
        held.lock();
        idle.push_back(machine);
        freed.notify_one();
    }
};

int main() {
    int t;
    cin >> t;
    Watchdog dog;
    while (t--) {
        int m, k;
        cin >> m >> k;
        vector<int> minutes(k);
        for (int& x : minutes) cin >> x;
        LaundryRoom room(m);
        int first = min(m, k);
        mutex desk;
        vector<int> busy(8, 0);
        int inside = 0, peak = 0, washed = 0;
        bool shared = false;
        atomic<bool> open(false);
        vector<thread> students;
        for (int i = 0; i < k; i++)
            students.emplace_back([&, i] {
                room.wash([&](int machine) {
                    bool real = machine >= 0 && machine < m;
                    {
                        lock_guard<mutex> g(desk);
                        if (!real || busy[machine]++ > 0) shared = true;
                        peak = max(peak, ++inside);
                        washed += minutes[i];
                    }
                    // The first washes end only when everyone else is waiting for a machine.
                    auto end = chrono::steady_clock::now() + chrono::milliseconds(100);
                    while (!open.load()) {
                        {
                            lock_guard<mutex> g(desk);
                            if (inside >= first && sleepingNow() >= k - first) open = true;
                        }
                        if (chrono::steady_clock::now() > end) open = true;
                        nap();
                    }
                    lock_guard<mutex> g(desk);
                    if (real) busy[machine]--;
                    inside--;
                });
            });
        for (thread& s : students) s.join();
        cout << "washed " << washed << " peak " << peak << " shared " << (shared ? "yes" : "no") << endl;
    }
    return 0;
}
