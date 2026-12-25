#include <bits/stdc++.h>
using namespace std;

// roads[i] joins roads[i].first and roads[i].second. Return {smallest risk, number of pairs}.
pair<long long, long long> bestRoad(int n, const vector<pair<int, int>>& roads) {
    int m = roads.size();
    vector<int> head(n + 1, -1), nxt(2 * m), to(2 * m);
    for (int i = 0; i < m; i++) {
        int u = roads[i].first, v = roads[i].second;
        to[2 * i] = v;
        nxt[2 * i] = head[u];
        head[u] = 2 * i;
        to[2 * i + 1] = u;
        nxt[2 * i + 1] = head[v];
        head[v] = 2 * i + 1;
    }
    vector<int> tin(n + 1, 0), low(n + 1, 0), sz(n + 1, 1), parent(n + 1, 0), used(n + 1, -1);
    vector<int> order = {1}, st = {1}, it = head;
    tin[1] = low[1] = 1;
    while (!st.empty()) {
        int a = st.back();
        int e = it[a];
        if (e >= 0) {
            it[a] = nxt[e];
            if (e / 2 == used[a]) continue;
            int b = to[e];
            if (tin[b]) {
                low[a] = min(low[a], tin[b]);
            } else {
                order.push_back(b);
                tin[b] = low[b] = order.size();
                parent[b] = a;
                used[b] = e / 2;
                st.push_back(b);
            }
        } else {
            st.pop_back();
            int p = parent[a];
            if (p) {
                sz[p] += sz[a];
                low[p] = min(low[p], low[a]);
            }
        }
    }
    vector<long long> down(n + 1, 0), ends(n + 1, 1);
    long long total = 0, best = -1, ways = 0;
    for (int i = n - 1; i > 0; i--) {
        int a = order[i], p = parent[a];
        long long weight = low[a] > tin[p] ? (long long)sz[a] * (n - sz[a]) : 0;
        total += weight;
        long long length = down[a] + weight;
        long long through = down[p] + length;
        if (through > best) {
            best = through;
            ways = ends[p] * ends[a];
        } else if (through == best) {
            ways += ends[p] * ends[a];
        }
        if (length > down[p]) {
            down[p] = length, ends[p] = ends[a];  // viz: merge
        } else if (length == down[p]) {
            ends[p] += ends[a];  // viz: tie
        }
    }
    return {total - best, ways};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> roads(m);
    for (auto& r : roads) cin >> r.first >> r.second;
    auto [risk, ways] = bestRoad(n, roads);
    cout << risk << ' ' << ways << '\n';
    return 0;
}
