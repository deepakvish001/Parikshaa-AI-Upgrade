#include <bits/stdc++.h>
using namespace std;

int findRoot(vector<int>& group, int x) {
    while (group[x] != x) {
        group[x] = group[group[x]];
        x = group[x];
    }
    return x;
}

// roads: {u, v, length}, queries: {s, t}, zones 1..n. Return one answer for each query.
vector<long long> minRanges(int n, const vector<long long>& b, vector<array<int, 3>> roads, const vector<array<int, 2>>& queries) {
    int all = 2 * n;
    vector<int> group(all), parent(all), height(all, 0), depth(all, 0);
    vector<long long> total(all, 0), need(all, 0);
    for (int i = 0; i < all; i++) group[i] = parent[i] = i;
    for (int i = 0; i < n; i++) total[i] = b[i];
    sort(roads.begin(), roads.end(), [](const array<int, 3>& a, const array<int, 3>& c) { return a[2] < c[2]; });
    int node = n;
    for (auto& r : roads) {
        int x = findRoot(group, r[0] - 1), y = findRoot(group, r[1] - 1);
        if (x == y) continue;
        total[node] = (int)(total[x] + total[y]);  // viz: merge
        height[node] = r[2];
        group[x] = group[y] = parent[x] = parent[y] = node;
        node++;
    }
    for (int x = node - 1; x >= 0; x--) {
        int p = parent[x];
        if (p != x) {
            depth[x] = depth[p] + 1;
            need[x] = max(0LL, height[p] - total[x]);
        }
    }
    const int LOG = 16;
    vector<vector<int>> up(LOG, vector<int>(node));
    vector<vector<long long>> most(LOG, vector<long long>(node));
    for (int x = 0; x < node; x++) up[0][x] = parent[x], most[0][x] = need[x];
    for (int k = 1; k < LOG; k++)
        for (int x = 0; x < node; x++) {
            up[k][x] = up[k - 1][up[k - 1][x]];
            most[k][x] = max(most[k - 1][x], most[k - 1][up[k - 1][x]]);
        }
    vector<long long> out;
    for (auto& ask : queries) {
        int x = ask[0] - 1, y = ask[1] - 1;
        long long best = 0;
        if (x != y && findRoot(group, x) != findRoot(group, y)) best = -1;
        else if (x != y) {
            for (int k = LOG - 1; k >= 0; k--) {
                if (depth[x] - (1 << k) >= depth[y]) best = max(best, most[k][x]), x = up[k][x];
                if (depth[y] - (1 << k) >= depth[x]) y = up[k][y];
            }
            for (int k = LOG - 1; k >= 0; k--)
                if (up[k][x] != up[k][y]) best = max(best, most[k][x]), x = up[k][x], y = up[k][y];
            best = max(best, need[x]);
        }
        out.push_back(best);  // viz: ask
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<long long> b(n);
    for (auto& v : b) cin >> v;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    vector<array<int, 2>> queries(q);
    for (auto& c : queries) cin >> c[0] >> c[1];
    for (long long v : minRanges(n, b, roads, queries)) cout << v << '\n';
    return 0;
}
