#include <bits/stdc++.h>
using namespace std;

int group_[30005];

int findGroup(int x) {
    while (group_[x] != x) x = group_[x] = group_[group_[x]];
    return x;
}

// marked: ration islands; edges: {u, v}. Return the number of new causeways.
int newCauseways(int n, const vector<int>& marked, const vector<pair<int, int>>& edges) {
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int i = 0; i < (int)edges.size(); i++) {
        adj[edges[i].first].push_back({edges[i].second, i});
        adj[edges[i].second].push_back({edges[i].first, i});
    }
    vector<int> cnt(n + 1, 0), tin(n + 1, 0), low(n + 1, 0), par(n + 1, 0), via(n + 1, -1), nxt(n + 1, 0);
    for (int x : marked) cnt[x] = 1;
    for (int i = 0; i <= n; i++) group_[i] = i;
    vector<pair<int, int>> needed;
    int root = marked[0], timer = 1;
    tin[root] = low[root] = 1;
    vector<int> st = {root};
    while (!st.empty()) {
        int v = st.back();
        if (nxt[v] < (int)adj[v].size()) {
            auto [w, e] = adj[v][nxt[v]++];
            if (e == via[v]) continue;
            if (tin[w]) {
                low[v] = min(low[v], tin[w]);
            } else {
                tin[w] = low[w] = ++timer;
                via[w] = e;
                par[w] = v;
                st.push_back(w);
            }
            continue;
        }
        st.pop_back();
        int p = par[v];
        if (p) {
            cnt[p] += cnt[v];  // viz: back
            low[p] = min(low[p], low[v]);
            if (low[v] <= tin[p]) group_[findGroup(v)] = findGroup(p);
            else if (cnt[v]) needed.push_back({p, v});
        }
    }
    vector<int> degree(n + 1, 0);
    for (auto [p, v] : needed) {
        degree[findGroup(p)]++;
        degree[findGroup(v)]++;
    }
    int ends = 0;
    for (int d : degree) ends += d == 1;
    return (ends + 1) / 2;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> marked(k);
    for (int& x : marked) cin >> x;
    vector<pair<int, int>> edges(m);
    for (auto& [u, v] : edges) cin >> u >> v;
    cout << newCauseways(n, marked, edges) << '\n';
    return 0;
}
