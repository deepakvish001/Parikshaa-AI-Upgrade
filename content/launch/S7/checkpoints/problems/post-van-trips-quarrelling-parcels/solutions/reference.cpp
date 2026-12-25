#include <bits/stdc++.h>
using namespace std;

// pairs holds parcel numbers from 1.
int fewestTrips(long long cap, const vector<long long>& weight, const vector<pair<int, int>>& pairs) {
    int n = weight.size();
    vector<int> enemy(n, 0);
    for (auto& p : pairs) {
        enemy[p.first - 1] |= 1 << (p.second - 1);
        enemy[p.second - 1] |= 1 << (p.first - 1);
    }
    int size = 1 << n;
    vector<char> ok(size, 1);
    vector<long long> load(size, 0);
    for (int mask = 1; mask < size; mask++) {
        int low = __builtin_ctz(mask), rest = mask & (mask - 1);
        load[mask] = load[rest] + weight[low];
        ok[mask] = ok[rest] && load[mask] <= cap && !(enemy[low] & rest);
    }
    vector<int> best(size, 0);
    for (int mask = 1; mask < size; mask++) {
        int low = mask & -mask, rest = mask ^ low, sub = rest, top = n;
        while (true) {
            if (ok[sub | low]) top = min(top, best[rest ^ sub] + 1);
            if (!sub) break;
            sub = (sub - 1) & rest;
        }
        best[mask] = top;  // viz: set
    }
    return best[size - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long cap;
    cin >> n >> m >> cap;
    vector<long long> weight(n);
    for (auto& w : weight) cin >> w;
    vector<pair<int, int>> pairs(m);
    for (auto& p : pairs) cin >> p.first >> p.second;
    cout << fewestTrips(cap, weight, pairs) << '\n';
    return 0;
}
