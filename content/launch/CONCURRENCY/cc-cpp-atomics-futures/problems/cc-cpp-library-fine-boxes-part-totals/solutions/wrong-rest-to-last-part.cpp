#include <malloc.h>
#include <chrono>
#include <condition_variable>
#include <cstdio>
#include <cstdlib>
#include <future>
#include <iostream>
#include <mutex>
#include <set>
#include <thread>
#include <vector>
using namespace std;

class Clerk {
    const vector<int>& slips;
    int expected;
    mutex m;
    condition_variable cv;
    int arrived = 0, running = 0;
    bool gaveUp = false;
    thread::id boss = this_thread::get_id();
    set<thread::id> used;

public:
    int peak = 0;
    Clerk(const vector<int>& slips, int expected) : slips(slips), expected(expected) {}
    long long addUp(int lo, int hi) {
        {
            unique_lock<mutex> lock(m);
            running++;
            arrived++;
            if (running > peak) peak = running;
            if (this_thread::get_id() != boss) used.insert(this_thread::get_id());
            cv.notify_all();
            // wait a little for the other helpers to start
            if (!gaveUp && !cv.wait_for(lock, chrono::milliseconds(300), [&] { return arrived >= expected; })) gaveUp = true;
        }
        long long s = 0;
        for (int i = max(lo, 0); i < hi && i < (int)slips.size(); i++) s += slips[i];
        lock_guard<mutex> lock(m);
        running--;
        return s;
    }
    int helpers() {
        lock_guard<mutex> lock(m);
        return (int)used.size();
    }
};

vector<long long> splitTotals(Clerk& clerk, int n, int k) {
    vector<future<long long>> parts;
    int base = n / k, extra = n % k, lo = 0;
    for (int p = 0; p < k; p++) {
        int hi = lo + base + (p == k - 1 ? extra : 0);
        parts.push_back(async(launch::async, [&clerk, lo, hi] { return clerk.addUp(lo, hi); }));
        lo = hi;
    }
    vector<long long> sums;
    for (auto& f : parts) sums.push_back(f.get());
    return sums;
}

mutex watchLock;
condition_variable watchCv;
bool finished = false;

int main() {
    mallopt(M_ARENA_MAX, 1);  // keep memory small with many threads
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> slips(n);
    for (int& x : slips) cin >> x;
    thread watch([] {
        unique_lock<mutex> lock(watchLock);
        if (!watchCv.wait_for(lock, chrono::milliseconds(1200), [] { return finished; })) {
            fputs("STUCK\n", stdout);
            fflush(stdout);
            _Exit(0);
        }
    });
    {
        Clerk clerk(slips, k);
        vector<long long> sums = splitTotals(clerk, n, k);
        long long total = 0;
        for (size_t i = 0; i < sums.size(); i++) {
            cout << (i ? " " : "") << sums[i];
            total += sums[i];
        }
        cout << '\n' << "total " << total << '\n';
        cout << "helpers " << clerk.helpers() << " together " << clerk.peak << '\n';
    }
    {
        lock_guard<mutex> lock(watchLock);
        finished = true;
    }
    watchCv.notify_all();
    watch.join();
    return 0;
}
