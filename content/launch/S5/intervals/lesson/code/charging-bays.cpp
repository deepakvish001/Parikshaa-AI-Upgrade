#include <bits/stdc++.h>
using namespace std;

// Electric buses at a depot. Bus i charges from minute s up to minute e: half-open [s, e).
// A bus that leaves at minute 20 frees its bay for a bus that arrives at minute 20.

// Way 1: a heap. Sort by arrival; a min-heap holds (leave time, bay) of the bays in use.
int baysHeap(vector<pair<int, int>> v, bool print) {
    sort(v.begin(), v.end());
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> busy;
    int bays = 0;
    for (auto [s, e] : v) {
        int bay;
        if (!busy.empty() && busy.top().first <= s) {  // the earliest leaver is gone: reuse its bay
            bay = busy.top().second;
            busy.pop();
        } else {
            bay = ++bays;  // every bay is busy: open a new one
        }
        busy.push({e, bay});
        if (print) cout << "bus [" << s << "," << e << "): bay " << bay << "\n";
    }
    return bays;
}

// Way 2: a sweep. +1 at each arrival, -1 at each leave; on a tie the leave (-1) comes first.
int baysSweep(const vector<pair<int, int>>& v) {
    vector<pair<int, int>> ev;
    for (auto [s, e] : v) {
        ev.push_back({s, +1});
        ev.push_back({e, -1});
    }
    sort(ev.begin(), ev.end());  // pairs: time first, then -1 before +1
    int cur = 0, best = 0;
    for (auto [t, d] : ev) {
        cur += d;
        best = max(best, cur);
    }
    return best;
}

unsigned long long seed = 7;
int nxt(int m) {  // a small random generator, the same in C++ and Java
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    return (int)((seed >> 33) % m);
}

int main() {
    vector<pair<int, int>> buses = {{0, 30}, {5, 20}, {15, 45}, {20, 35}, {30, 50}, {40, 60}, {45, 55}};
    int a = baysHeap(buses, true);
    cout << "heap: " << a << " bays, sweep: " << baysSweep(buses) << " bays\n";

    vector<pair<int, int>> big;
    for (int i = 0; i < 20000; i++) {
        int s = nxt(1000000);
        big.push_back({s, s + 1 + nxt(3000)});
    }
    cout << "20000 random buses: heap " << baysHeap(big, false) << ", sweep " << baysSweep(big) << "\n";
}
