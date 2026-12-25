#include <bits/stdc++.h>
using namespace std;

// Return the smallest total time, or -1. Each edge is {u, v, t, f}.
long long fastestTaxi(int n, int s, int up, int down, const vector<array<int, 4>>& edges) {
    if (n == 1) return 0;
    vector<vector<int>> channels(n + 1);
    channels[1].push_back(s);
    for (auto& e : edges) {
        channels[e[0]].push_back(e[3]);
        channels[e[1]].push_back(e[3]);
    }
    vector<int> first(n + 2, 0);
    for (int x = 1; x <= n; x++) {
        auto& c = channels[x];
        std::sort(c.begin(), c.end());
        c.erase(std::unique(c.begin(), c.end()), c.end());
        first[x + 1] = first[x] + c.size();
    }
    auto id = [&](int x, int f) {
        return first[x] + int(std::lower_bound(channels[x].begin(), channels[x].end(), f) - channels[x].begin());
    };
    vector<vector<pair<int, long long>>> graph(first[n + 1]);
    for (int x = 1; x <= n; x++)
        for (int i = 1; i < (int)channels[x].size(); i++) {
            long long gap = channels[x][i] - channels[x][i - 1];
            graph[first[x] + i - 1].push_back({first[x] + i, gap * up});
            graph[first[x] + i].push_back({first[x] + i - 1, gap * down});
        }
    for (auto& e : edges) {
        int a = id(e[0], e[3]), b = id(e[1], e[3]);
        graph[a].push_back({b, e[2]});
        graph[b].push_back({a, e[2]});
    }
    vector<long long> best(graph.size(), LLONG_MAX);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> queue;
    int start = id(1, s);
    best[start] = 0;
    for (int i = first[1]; i < first[2]; i++) {
        best[i] = 0;
        queue.push({0, i});
    }
    while (!queue.empty()) {
        auto [time, at] = queue.top();
        queue.pop();
        if (time > best[at]) continue;
        if (at >= first[n] && at < first[n + 1]) return time;  // viz: relax
        for (auto [to, cost] : graph[at]) {
            if (time + cost < best[to]) {
                best[to] = time + cost;
                queue.push({time + cost, to});
            }
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s, up, down;
    cin >> n >> m >> s >> up >> down;
    vector<array<int, 4>> edges(m);
    for (auto& e : edges) cin >> e[0] >> e[1] >> e[2] >> e[3];
    cout << fastestTaxi(n, s, up, down, edges) << '\n';
    return 0;
}
