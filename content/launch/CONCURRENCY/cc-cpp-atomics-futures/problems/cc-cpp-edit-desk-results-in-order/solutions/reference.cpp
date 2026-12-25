#include <malloc.h>
#include <chrono>
#include <condition_variable>
#include <cstdio>
#include <cstdlib>
#include <functional>
#include <future>
#include <iostream>
#include <mutex>
#include <queue>
#include <set>
#include <stdexcept>
#include <string>
#include <thread>
#include <vector>
using namespace std;

vector<string> runShots(int w, const vector<function<long long()>>& shots) {
    queue<packaged_task<long long()>> waiting;
    vector<future<long long>> reports;
    for (const auto& shot : shots) {
        packaged_task<long long()> task(shot);
        reports.push_back(task.get_future());
        waiting.push(move(task));
    }
    mutex m;
    vector<thread> editors;
    for (int i = 0; i < w; i++) {
        editors.emplace_back([&] {
            for (;;) {
                packaged_task<long long()> task;
                {
                    lock_guard<mutex> lock(m);
                    if (waiting.empty()) return;
                    task = move(waiting.front());
                    waiting.pop();
                }
                task();
            }
        });
    }
    vector<string> out;
    for (auto& report : reports) {
        try {
            out.push_back("ok " + to_string(report.get()));
        } catch (const exception& e) {
            out.push_back(string("error ") + e.what());
        }
    }
    for (auto& t : editors) t.join();
    return out;
}

struct Desk {
    mutex m;
    condition_variable cv;
    bool gaveUp = false;
    int arrived = 0, inside = 0, peak = 0;
    vector<bool> over;
    set<thread::id> used;
};

mutex watchLock;
condition_variable watchCv;
bool finished = false;

void playRound(int w, const vector<long long>& shots) {
    int count = shots.size(), first = min(w, count);
    Desk desk;
    desk.over.assign(count, false);
    thread::id boss = this_thread::get_id();
    vector<function<long long()>> jobs;
    for (int i = 0; i < count; i++) {
        long long x = shots[i];
        jobs.push_back([&, i, x]() -> long long {
            {
                unique_lock<mutex> lock(desk.m);
                desk.arrived++;
                desk.inside++;
                if (desk.inside > desk.peak) desk.peak = desk.inside;
                if (this_thread::get_id() != boss) desk.used.insert(this_thread::get_id());
                desk.cv.notify_all();
                // the first shots finish in reverse order
                if (i < first) {
                    auto ready = [&] { return desk.arrived >= first && (i + 1 >= first || desk.over[i + 1]); };
                    if (!desk.gaveUp && !desk.cv.wait_for(lock, chrono::milliseconds(300), ready)) desk.gaveUp = true;
                }
            }
            if (i + 1 < first) this_thread::sleep_for(chrono::milliseconds(4));
            {
                lock_guard<mutex> lock(desk.m);
                desk.over[i] = true;
                desk.inside--;
            }
            desk.cv.notify_all();
            if (x == -1) throw runtime_error("shot " + to_string(i + 1) + " is dim");
            if (x == -2) throw out_of_range("shot " + to_string(i + 1) + " is lost");
            return 3 * x + 1;
        });
    }
    vector<string> out = runShots(w, jobs);
    for (const string& line : out) cout << line << '\n';
    lock_guard<mutex> lock(desk.m);
    cout << "workers " << desk.used.size() << " peak " << desk.peak << '\n';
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
        vector<long long> shots(count);
        for (auto& x : shots) cin >> x;
        playRound(w, shots);
    }
    {
        lock_guard<mutex> lock(watchLock);
        finished = true;
    }
    watchCv.notify_all();
    watch.join();
    return 0;
}
