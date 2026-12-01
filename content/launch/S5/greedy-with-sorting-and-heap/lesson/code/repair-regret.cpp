#include <bits/stdc++.h>
using namespace std;

// Worked example 2: a phone repair shop opens at hour 0 and fixes one phone at a
// time. Repair i takes t hours and must be done by hour d. Do as many as possible.
// Regret greedy: take every repair in deadline order. If the clock passes the
// deadline, undo the longest repair taken so far (a max-heap gives it).
unsigned long long seed = 77;
int rnd(int lo, int hi) {
    seed = (seed * 1103515245ULL + 12345ULL) % 2147483648ULL;
    return lo + (int)(seed % (unsigned long long)(hi - lo + 1));
}

int greedyCount(vector<array<int, 2>> rep) {  // {deadline, hours}
    sort(rep.begin(), rep.end());
    priority_queue<int> taken;  // max-heap of hours
    long long clock = 0;
    for (auto [d, t] : rep) {
        taken.push(t);
        clock += t;
        if (clock > d) { clock -= taken.top(); taken.pop(); }
    }
    return taken.size();
}

// Brute force: a set of repairs fits if, done in deadline order, each one ends in time.
int bruteCount(vector<array<int, 2>> rep) {
    sort(rep.begin(), rep.end());
    int n = rep.size(), best = 0;
    for (int mask = 0; mask < (1 << n); mask++) {
        long long clock = 0;
        bool ok = true;
        for (int i = 0; i < n; i++)
            if (mask >> i & 1) {
                clock += rep[i][1];
                if (clock > rep[i][0]) ok = false;
            }
        if (ok) best = max(best, __builtin_popcount(mask));
    }
    return best;
}

int main() {
    // {deadline, hours}, already in deadline order; names R1..R7
    vector<array<int, 2>> rep = {{5, 5}, {6, 2}, {8, 3}, {9, 4}, {10, 1}, {12, 3}, {13, 2}};
    priority_queue<pair<int, int>> taken;  // (hours, repair number)
    long long clock = 0;
    for (int i = 0; i < (int)rep.size(); i++) {
        auto [d, t] = rep[i];
        taken.push({t, i + 1});
        clock += t;
        cout << "R" << i + 1 << " (" << t << " h, by hour " << d << "): clock " << clock;
        if (clock > d) {
            auto [lt, id] = taken.top();
            taken.pop();
            clock -= lt;
            cout << " > " << d << ", undo R" << id << " (" << lt << " h), clock " << clock;
        }
        cout << ", taken " << taken.size() << "\n";
    }
    cout << "most repairs: " << taken.size() << "\n";

    int tests = 3000, same = 0;
    for (int k = 0; k < tests; k++) {
        int n = rnd(1, 10);
        vector<array<int, 2>> r(n);
        for (auto& x : r) x = {rnd(1, 20), rnd(1, 8)};
        if (greedyCount(r) == bruteCount(r)) same++;
    }
    cout << "random tests: " << same << " of " << tests << " match brute force\n";
}
