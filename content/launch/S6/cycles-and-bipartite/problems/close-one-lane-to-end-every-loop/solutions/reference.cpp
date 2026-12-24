#include <bits/stdc++.h>
using namespace std;

typedef vector<vector<pair<int, int>>> Lanes;

bool acyclicWithout(int n, const Lanes& adj, vector<int> left, const vector<pair<int, int>>& lanes, int skip) {
    if (skip) left[lanes[skip - 1].second]--;
    vector<int> ready;
    for (int v = 1; v <= n; v++)
        if (!left[v]) ready.push_back(v);
    int done = 0;
    while (!ready.empty()) {
        int u = ready.back();
        ready.pop_back();
        done++;  // viz: peel
        for (auto& e : adj[u])
            if (e.second != skip && --left[e.first] == 0) ready.push_back(e.first);
    }
    return done == n;
}

vector<int> findLoop(int n, const Lanes& adj) {
    vector<int> color(n + 1, 0), parent(n + 1, 0), into(n + 1, 0), used(n + 1, 0), stack;
    for (int s = 1; s <= n; s++) {
        if (color[s]) continue;
        color[s] = 1;
        stack.push_back(s);
        while (!stack.empty()) {
            int u = stack.back();
            if (used[u] == (int)adj[u].size()) {
                color[u] = 2;
                stack.pop_back();
                continue;
            }
            auto [v, i] = adj[u][used[u]++];
            if (color[v] == 0) {
                color[v] = 1;
                parent[v] = u;
                into[v] = i;
                stack.push_back(v);
            } else if (color[v] == 1) {
                vector<int> loop = {i};
                for (; u != v; u = parent[u]) loop.push_back(into[u]);
                return loop;
            }
        }
    }
    return {};
}

int laneToClose(int n, const vector<pair<int, int>>& lanes) {
    Lanes adj(n + 1);
    vector<int> indeg(n + 1, 0);
    for (int i = 0; i < (int)lanes.size(); i++) {
        adj[lanes[i].first].push_back({lanes[i].second, i + 1});
        indeg[lanes[i].second]++;
    }
    vector<int> loop = findLoop(n, adj);
    if (loop.empty()) return 0;
    sort(loop.begin(), loop.end());
    for (int i : loop)
        if (acyclicWithout(n, adj, indeg, lanes, i)) return i;
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> lanes(m);
    for (auto& l : lanes) cin >> l.first >> l.second;
    cout << laneToClose(n, lanes) << '\n';
    return 0;
}
