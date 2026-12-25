#include <bits/stdc++.h>
using namespace std;

struct Road {
    int u, v;
    long long w;
};

int root(vector<int>& jump, int x) {
    while (jump[x] != x) {
        jump[x] = jump[jump[x]];
        x = jump[x];
    }
    return x;
}

// Return the guaranteed time from town 1 to town n, or -1.
long long worstCaseTime(int n, const vector<Road>& roads) {
    const long long INF = (long long)1e18;
    vector<vector<pair<int, int>>> near(n + 1);
    for (int i = 0; i < (int)roads.size(); i++) {
        near[roads[i].u].push_back({roads[i].v, i});
        near[roads[i].v].push_back({roads[i].u, i});
    }
    vector<long long> dist(n + 1, INF), detour(n + 1, INF), value(n + 1, INF);
    vector<int> up(n + 1, 0), used(n + 1, -1), depth(n + 1, 0), jump(n + 1);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> queue;
    dist[n] = 0;
    queue.push({0, n});
    while (!queue.empty()) {
        auto [d, x] = queue.top();
        queue.pop();
        if (d > dist[x]) continue;
        if (x != n) depth[x] = depth[up[x]] + 1;
        for (auto [y, i] : near[x])
            if (d + roads[i].w < dist[y]) {
                dist[y] = d + roads[i].w;
                up[y] = x;
                used[y] = i;
                queue.push({dist[y], y});
            }
    }
    vector<char> inTree(roads.size(), 0);
    for (int x = 1; x <= n; x++)
        if (used[x] >= 0) inTree[used[x]] = 1;
    vector<pair<long long, int>> outside;
    for (int i = 0; i < (int)roads.size(); i++)
        if (!inTree[i] && dist[roads[i].u] < INF) outside.push_back({(int)(dist[roads[i].u] + roads[i].w + dist[roads[i].v]), i});
    sort(outside.begin(), outside.end());
    for (int x = 0; x <= n; x++) jump[x] = x;
    for (auto [total, i] : outside) {
        int a = root(jump, roads[i].u), b = root(jump, roads[i].v);
        while (a != b) {
            if (depth[a] < depth[b]) swap(a, b);
            detour[a] = total - dist[a];  // viz: detour
            jump[a] = up[a];
            a = root(jump, a);
        }
    }
    value[n] = 0;
    queue.push({0, n});
    while (!queue.empty()) {
        auto [d, x] = queue.top();
        queue.pop();
        if (d > value[x]) continue;
        for (auto [y, i] : near[x]) {
            long long cost = max(detour[y], d + roads[i].w);
            if (cost < value[y]) {
                value[y] = cost;  // viz: value
                queue.push({cost, y});
            }
        }
    }
    return value[1] < INF ? value[1] : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<Road> roads(m);
    for (Road& r : roads) cin >> r.u >> r.v >> r.w;
    cout << worstCaseTime(n, roads) << '\n';
    return 0;
}
