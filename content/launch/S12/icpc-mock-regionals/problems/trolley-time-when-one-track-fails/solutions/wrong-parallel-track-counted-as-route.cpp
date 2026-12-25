#include <bits/stdc++.h>
using namespace std;

vector<long long> detourTimes(int n, const vector<array<int, 3>>& edges) {
    int m = edges.size();
    vector<vector<pair<int, int>>> near(n + 1);
    for (int i = 0; i < m; i++) {
        near[edges[i][0]].push_back({edges[i][1], i});
        near[edges[i][1]].push_back({edges[i][0], i});
    }
    struct Tree {
        vector<long long> dist;
        vector<int> parent, via, order;
    };
    auto dijkstra = [&](int source) {
        Tree t{vector<long long>(n + 1, -1), vector<int>(n + 1, 0), vector<int>(n + 1, -1), {}};
        using Item = tuple<long long, int, int, int>;
        priority_queue<Item, vector<Item>, greater<Item>> heap;
        heap.push({0, source, 0, -1});
        while (!heap.empty()) {
            auto [d, x, p, e] = heap.top();
            heap.pop();
            if (t.dist[x] >= 0) continue;
            t.dist[x] = d, t.parent[x] = p, t.via[x] = e;
            t.order.push_back(x);  // viz: settle
            for (auto [y, i] : near[x])
                if (t.dist[y] < 0) heap.push({d + edges[i][2], y, x, i});
        }
        return t;
    };
    Tree a = dijkstra(1);
    if (a.dist[n] < 0) return vector<long long>(m, -1);
    Tree b = dijkstra(n);
    vector<int> path = {n};
    while (path.back() != 1) path.push_back(a.parent[path.back()]);
    reverse(path.begin(), path.end());
    int steps = path.size() - 1;
    vector<char> onPath(m, 0);
    for (int i = 1; i <= steps; i++)
        for (auto [y, e] : near[path[i]])
            if (y == path[i - 1]) onPath[e] = 1;
    vector<int> from(n + 1, -1), to(n + 1, -1);
    for (int i = 0; i <= steps; i++) from[path[i]] = to[path[i]] = i;
    for (int x : a.order)
        if (from[x] < 0) from[x] = from[a.parent[x]];
    for (int x : b.order)
        if (to[x] < 0) to[x] = to[b.parent[x]];
    vector<tuple<long long, int, int>> found;
    for (int i = 0; i < m; i++) {
        int u = edges[i][0], v = edges[i][1], w = edges[i][2];
        if (onPath[i] || a.dist[u] < 0) continue;
        for (int turn = 0; turn < 2; turn++) {
            if (from[u] < to[v]) found.push_back({a.dist[u] + w + b.dist[v], from[u], to[v]});
            swap(u, v);
        }
    }
    sort(found.begin(), found.end());
    vector<int> nxt(steps + 1);
    for (int i = 0; i <= steps; i++) nxt[i] = i;
    vector<long long> best(steps, -1);
    for (auto [value, low, high] : found) {
        int i = low;
        while (true) {
            while (nxt[i] != i) i = nxt[i] = nxt[nxt[i]];
            if (i >= high) break;
            best[i] = value;
            nxt[i] = i + 1;  // viz: fill
        }
    }
    vector<long long> answer(m, a.dist[n]);
    for (int i = 1; i <= steps; i++) answer[a.via[path[i]]] = best[i - 1];
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> edges(m);
    for (auto& e : edges) cin >> e[0] >> e[1] >> e[2];
    vector<long long> answer = detourTimes(n, edges);
    for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}
