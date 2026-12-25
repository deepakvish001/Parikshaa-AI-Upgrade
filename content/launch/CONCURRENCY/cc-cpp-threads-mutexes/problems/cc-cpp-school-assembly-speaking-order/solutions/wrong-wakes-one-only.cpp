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

// Waits until every started thread is asleep or has finished.
void settle(int started, atomic<int>& finished) {
    auto end = chrono::steady_clock::now() + chrono::milliseconds(100);
    while (sleepingNow() + finished.load() < started && chrono::steady_clock::now() < end) nap();
}

// Wakes the sleepers one at a time although nothing has changed (a false wake-up).
void falseWakes(int started, atomic<int>& finished) {
    int many = sleepingNow();
    for (int i = 0; i < many; i++) {
        {
            lock_guard<mutex> g(bellListLock);
            for (CondVar* b : bells) b->notify_one();
        }
        settle(started, finished);
    }
}

class Assembly {
    mutex m;
    CondVar bell;
    int turn = 0;

public:
    void speak(int pos, const function<void()>& say) {
        unique_lock<mutex> held(m);
        bell.wait(held, [&] { return turn == pos; });
        say();
        turn++;
        bell.notify_one();
    }
};

int main() {
    int t;
    cin >> t;
    Watchdog dog;
    while (t--) {
        int n;
        cin >> n;
        vector<int> pos(n), roll(n);
        for (int i = 0; i < n; i++) cin >> pos[i] >> roll[i];
        Assembly assembly;
        mutex logLock;
        vector<int> said;
        atomic<int> finished(0);
        vector<thread> threads;
        for (int i = 0; i < n; i++) {
            threads.emplace_back([&, i] {
                thread::id self = this_thread::get_id();
                assembly.speak(pos[i], [&] {
                    lock_guard<mutex> g(logLock);
                    said.push_back(this_thread::get_id() == self ? roll[i] : -1);
                });
                finished++;
            });
            settle(i + 1, finished);
            if (i + 1 < n) falseWakes(i + 1, finished);
        }
        for (thread& th : threads) th.join();
        for (size_t i = 0; i < said.size(); i++) cout << (i ? " " : "") << said[i];
        cout << endl;
    }
    return 0;
}
