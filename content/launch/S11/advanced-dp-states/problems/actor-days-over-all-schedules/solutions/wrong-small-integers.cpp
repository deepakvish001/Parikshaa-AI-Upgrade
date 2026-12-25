#include <bits/stdc++.h>
using namespace std;

vector<long long> actorDays(int n, const vector<pair<int, int>>& rules, const vector<vector<int>>& actors) {
    int size = 1 << n;
    vector<int> need(n, 0);
    for (auto [u, v] : rules) need[v - 1] |= 1 << (u - 1);
    vector<long long> reach(size, 0), finish(size, 0), through(size, 0);
    reach[0] = 1;
    for (int mask = 0; mask < size; mask++) {
        if (!reach[mask]) continue;
        for (int v = 0; v < n; v++)
            if (!(mask >> v & 1) && (mask & need[v]) == need[v]) reach[mask | 1 << v] += reach[mask];  // viz: reach
    }
    finish[size - 1] = 1;
    for (int mask = size - 1; mask >= 0; mask--) {
        if (!reach[mask]) continue;
        for (int v = 0; v < n; v++)
            if (!(mask >> v & 1) && (mask & need[v]) == need[v]) finish[mask] += finish[mask | 1 << v];
        through[mask] = (int)((unsigned)reach[mask] * (unsigned)finish[mask]);
    }
    vector<long long> inside = through, around = through;
    for (int v = 0; v < n; v++)
        for (int mask = 0; mask < size; mask++)
            if (mask >> v & 1) {
                inside[mask] += inside[mask ^ 1 << v];
                around[mask ^ 1 << v] += around[mask];
            }
    long long base = reach[size - 1] * (n + 2);
    vector<long long> result;
    for (const auto& scenes : actors) {
        int have = 0;
        for (int s : scenes) have |= 1 << (s - 1);
        result.push_back(base - inside[size - 1 - have] - around[have]);
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, r, q;
    cin >> n >> r >> q;
    vector<pair<int, int>> rules(r);
    for (auto& [u, v] : rules) cin >> u >> v;
    vector<vector<int>> actors(q);
    for (auto& scenes : actors) {
        int k;
        cin >> k;
        scenes.resize(k);
        for (int& s : scenes) cin >> s;
    }
    for (long long x : actorDays(n, rules, actors)) cout << x << '\n';
    return 0;
}
