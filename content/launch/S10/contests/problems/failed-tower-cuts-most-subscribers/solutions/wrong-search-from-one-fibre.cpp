#include <bits/stdc++.h>
using namespace std;

// s[i - 1] and fibre[i - 1] belong to tower i. Return {tower, subscribers who lose service}.
pair<int, long long> worstTower(int n, const vector<int>& s, const string& fibre, const vector<pair<int, int>>& links) {
    vector<vector<int>> adj(n + 1);
    for (const auto& [u, v] : links) {
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    for (int i = 1; i <= n; i++)
        if (fibre[i - 1] == '1' && adj[0].empty()) {
            adj[0].push_back(i);
            adj[i].push_back(0);
        }
    vector<int> disc(n + 1, 0), low(n + 1, 0), parent(n + 1, -1), pointer(n + 1, 0);
    vector<long long> below(n + 1, 0);
    for (int i = 1; i <= n; i++) below[i] = s[i - 1];
    vector<long long> loss = below;
    int timer = 1;
    disc[0] = low[0] = 1;
    vector<int> order = {0};
    while (!order.empty()) {
        int v = order.back();
        if (pointer[v] < (int)adj[v].size()) {
            int w = adj[v][pointer[v]++];
            if (!disc[w]) {
                disc[w] = low[w] = ++timer;
                parent[w] = v;
                order.push_back(w);
            } else if (w != parent[v] && disc[w] < low[v]) {
                low[v] = disc[w];
            }
        } else {
            order.pop_back();  // viz: done
            int p = parent[v];
            if (p >= 0) {
                low[p] = min(low[p], low[v]);
                below[p] += below[v];
                if (p && low[v] >= disc[p]) loss[p] += below[v];
            }
        }
    }
    int best = 1;
    for (int i = 2; i <= n; i++)
        if (loss[i] > loss[best]) best = i;
    return {best, loss[best]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> s(n);
    for (int& x : s) cin >> x;
    string fibre;
    cin >> fibre;
    vector<pair<int, int>> links(m);
    for (auto& [u, v] : links) cin >> u >> v;
    auto [tower, lost] = worstTower(n, s, fibre, links);
    cout << tower << ' ' << lost << '\n';
    return 0;
}
