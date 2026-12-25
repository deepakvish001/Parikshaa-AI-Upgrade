#include <malloc.h>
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

class Pool {
    deque<function<void()>> jobs;
    mutex m;
    condition_variable cv;
    bool closing = false;
    vector<thread> crew;

    void work() {
        for (;;) {
            function<void()> job;
            {
                unique_lock<mutex> lock(m);
                cv.wait(lock, [this] { return closing || !jobs.empty(); });
                if (jobs.empty()) return;
                job = move(jobs.front());
                jobs.pop_front();
                job();
            }
        }
    }

public:
    explicit Pool(int w) {
        for (int i = 0; i < w; i++) crew.emplace_back([this] { work(); });
    }
    void post(function<void()> job) {
        {
            lock_guard<mutex> lock(m);
            jobs.push_back(move(job));
        }
        cv.notify_one();
    }
    ~Pool() {
        {
            lock_guard<mutex> lock(m);
            closing = true;
        }
        cv.notify_all();
        for (auto& t : crew) t.join();
    }
};

struct Room {
    mutex m;
    condition_variable cv;
    bool allPosted = false, open = false, gaveUp = false;
    int arrived = 0, inside = 0, peak = 0, done = 0;
    long long check = 0;
    set<thread::id> used;
    vector<int> started;
};

mutex watchLock;
condition_variable watchCv;
bool finished = false;

void playRound(int w, const vector<long long>& pages) {
    int count = pages.size(), first = min(w, count);
    Room room;
    thread::id boss = this_thread::get_id();
    {
        Pool pool(w);
        for (int i = 0; i < count; i++) {
            pool.post([&, i] {
                unique_lock<mutex> lock(room.m);
                room.started.push_back(i);
                room.arrived++;
                room.inside++;
                if (room.inside > room.peak) room.peak = room.inside;
                if (this_thread::get_id() != boss) room.used.insert(this_thread::get_id());
                room.cv.notify_all();
                // the first jobs stay until the room is closing, so later jobs are still waiting then
                if (!room.open && !room.gaveUp) {
                    if (!room.cv.wait_for(lock, chrono::milliseconds(300), [&] { return room.allPosted && room.arrived >= first; })) room.gaveUp = true;
                    lock.unlock();
                    this_thread::sleep_for(chrono::milliseconds(30));
                    lock.lock();
                    room.open = true;
                }
                room.done++;
                room.check += (long long)(i + 1) * pages[i] * pages[i];
                room.inside--;
            });
        }
        {
            lock_guard<mutex> lock(room.m);
            room.allPosted = true;
        }
        room.cv.notify_all();
    }
    lock_guard<mutex> lock(room.m);
    bool inOrder = (int)room.started.size() == count;
    for (int i = 0; inOrder && i < count; i++) inOrder = room.started[i] == i;
    cout << "done " << room.done << " check " << room.check << " workers " << room.used.size() << " peak " << room.peak
         << " order " << (w != 1 ? "-" : inOrder ? "yes" : "no") << '\n';
    cout.flush();
}

int main() {
    mallopt(M_ARENA_MAX, 1);  // keep memory small with many threads
    int r;
    cin >> r;
    thread watch([] {
        unique_lock<mutex> lock(watchLock);
        if (!watchCv.wait_for(lock, chrono::milliseconds(1500), [] { return finished; })) {
            fputs("STUCK\n", stdout);
            fflush(stdout);
            _Exit(0);
        }
    });
    while (r--) {
        int w, count;
        cin >> w >> count;
        vector<long long> pages(count);
        for (auto& x : pages) cin >> x;
        playRound(w, pages);
    }
    {
        lock_guard<mutex> lock(watchLock);
        finished = true;
    }
    watchCv.notify_all();
    watch.join();
    return 0;
}
