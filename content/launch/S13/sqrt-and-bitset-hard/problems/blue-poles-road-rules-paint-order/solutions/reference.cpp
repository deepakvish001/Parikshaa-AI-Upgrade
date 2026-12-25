#include <bits/stdc++.h>
using namespace std;

// roads holds {u, v, rule}. Return {how many k, closest k}, or {0, 0} if impossible.
pair<int, int> bluePoles(int n, const vector<array<int, 3>>& roads, int h) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (auto& [u, v, c] : roads) {
        near[u].push_back({v, c});
        near[v].push_back({u, c});
    }
    vector<int> colour(n + 1, -1), many(n + 1, 0);
    int base = 0;
    for (int start = 1; start <= n; start++) {
        if (colour[start] >= 0) continue;
        colour[start] = 0;
        vector<int> group = {start};
        int ones = 0;
        for (size_t i = 0; i < group.size(); i++) {
            int u = group[i];
            ones += colour[u];
            for (auto [v, c] : near[u]) {
                int want = colour[u] ^ c;
                if (colour[v] < 0) {
                    colour[v] = want;
                    group.push_back(v);
                } else if (colour[v] != want) {
                    return {0, 0};
                }
            }
        }
        int zeros = (int)group.size() - ones;
        base += min(ones, zeros);
        many[abs(ones - zeros)]++;
    }
    static bitset<60001> reach;
    reach.reset();
    reach[0] = 1;
    for (int d = 1; d <= n; d++) {
        int left = many[d];  // viz: size
        if (left > 2) {
            int pairs = (left - 1) / 2;
            many[2 * d] += pairs;
            left -= 2 * pairs;
        }
        while (left-- > 0) reach |= reach << d;
    }
    reach <<= base;
    int kinds = (int)reach.count(), best = -1;
    for (int k = 0; k <= n; k++) {
        if (reach[k] && (best < 0 || abs(k - h) < abs(best - h))) best = k;
    }
    return {kinds, best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, h;
    cin >> n >> m >> h;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    auto [kinds, best] = bluePoles(n, roads, h);
    if (kinds == 0) cout << -1 << '\n';
    else cout << kinds << ' ' << best << '\n';
    return 0;
}
