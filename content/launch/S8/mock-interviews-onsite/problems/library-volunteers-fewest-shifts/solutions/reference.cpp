#include <bits/stdc++.h>
using namespace std;

// clashes holds pairs of job numbers from 1. Return the fewest shifts.
int fewestShifts(const vector<int>& hours, int limit, const vector<pair<int, int>>& clashes) {
    int n = hours.size(), size = 1 << n;
    vector<int> bad(n, 0), total(size, 0), best(size, 0);
    vector<char> ok(size, 1);
    for (auto [x, y] : clashes) {
        bad[x - 1] |= 1 << (y - 1);
        bad[y - 1] |= 1 << (x - 1);
    }
    for (int mask = 1; mask < size; mask++) {
        int low = __builtin_ctz(mask), rest = mask & (mask - 1);
        total[mask] = total[rest] + hours[low];
        ok[mask] = ok[rest] && total[mask] <= limit && !(bad[low] & rest);
    }
    for (int mask = 1; mask < size; mask++) {
        int low = mask & -mask, others = mask ^ low, least = n;
        for (int sub = others;; sub = (sub - 1) & others) {
            if (ok[sub | low]) least = min(least, best[others ^ sub]);
            if (!sub) break;
        }
        best[mask] = least + 1;  // viz: set
    }
    return best[size - 1];
}

int main() {
    int n, limit, m;
    cin >> n >> limit >> m;
    vector<int> hours(n);
    for (int& h : hours) cin >> h;
    vector<pair<int, int>> clashes(m);
    for (auto& c : clashes) cin >> c.first >> c.second;
    cout << fewestShifts(hours, limit, clashes) << '\n';
    return 0;
}
