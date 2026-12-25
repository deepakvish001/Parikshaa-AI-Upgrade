#include <bits/stdc++.h>
using namespace std;

static vector<int> spread(const vector<vector<int>>& near, const vector<int>& sources, vector<int>& order, vector<int>& parent) {
    vector<int> dist(near.size(), -1);
    parent.assign(near.size(), 0);
    order = sources;
    for (int v : sources) dist[v] = 0;
    for (size_t head = 0; head < order.size(); head++) {
        int v = order[head];
        for (int w : near[v])
            if (dist[w] < 0) {
                dist[w] = dist[v] + 1;
                parent[w] = v;
                order.push_back(w);
            }
    }
    return dist;
}

// Return n answers, for the desk at 1, 2, ..., n.
vector<int> leastWalk(int n, const vector<pair<int, int>>& edges, const vector<int>& waiting) {
    vector<vector<int>> near(n + 1);
    for (auto [u, v] : edges) {
        near[u].push_back(v);
        near[v].push_back(u);
    }
    vector<int> order, parent, o, p;
    auto bfs = [&](int v) { return spread(near, {v}, o, p); };
    auto farthest = [&](const vector<int>& value, int skip) {
        int best = waiting[0] != skip ? waiting[0] : waiting.back();
        for (int b : waiting)
            if (b != skip && value[b] > value[best]) best = b;
        return best;
    };
    int first = farthest(bfs(waiting[0]), 0);
    vector<int> fromFirst = spread(near, {first}, order, parent);
    int second = farthest(fromFirst, 0);
    vector<char> needed(n + 1, 0);
    for (int v : waiting) needed[v] = 1;
    for (int i = n - 1; i > 0; i--)
        if (needed[order[i]]) needed[parent[order[i]]] = 1;
    vector<int> core;
    for (int v = 1; v <= n; v++)
        if (needed[v]) core.push_back(v);
    vector<int> nearCore = spread(near, core, o, p);
    vector<int> join(n + 1, 0), value(n + 1, 0);
    vector<int> ends[2] = {fromFirst, bfs(second)};
    vector<int> reach = bfs(waiting[0]);
    for (auto& fromEnd : ends) {
        for (int v = 1; v <= n; v++) value[v] = reach[v] + fromEnd[v];
        int one = farthest(value, 0);
        vector<int> fromOne = bfs(one);
        for (int v = 1; v <= n; v++) value[v] = fromOne[v] + fromEnd[v];
        int two = waiting.size() > 1 ? farthest(value, one) : one;
        vector<int> fromTwo = bfs(two);
        for (int s = 1; s <= n; s++) {
            int other = std::max(fromOne[s] + fromEnd[one], fromTwo[s] + fromEnd[two]);
            join[s] = std::max(join[s], (fromEnd[s] + other) / 2);
        }
    }
    vector<int> out;
    for (int s = 1; s <= n; s++) {
        vector<int> depth = bfs(s);
        int far = farthest(depth, 0);
        vector<int> again = bfs(far);
        int most = 0;
        for (int b : waiting) most = std::max(most, (depth[far] + depth[b] + again[b]) / 2);
        join[s] = most;
        int corridors = (int)core.size() - 1 + nearCore[s];
        out.push_back(2 * corridors - join[s]);  // viz: desk
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<pair<int, int>> edges(n - 1);
    for (auto& [u, v] : edges) cin >> u >> v;
    vector<int> waiting(k);
    for (int& w : waiting) cin >> w;
    for (int a : leastWalk(n, edges, waiting)) cout << a << ' ';
    cout << '\n';
    return 0;
}
