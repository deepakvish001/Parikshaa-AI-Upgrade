#include <bits/stdc++.h>
using namespace std;

// Return a string of n letters 'A' / 'B'.
string splitHalls(int n, const vector<int>& a, const vector<int>& b, const vector<pair<int, int>>& edges) {
    vector<vector<int>> adj(n);
    for (auto [u, v] : edges) {
        adj[u - 1].push_back(v - 1);
        adj[v - 1].push_back(u - 1);
    }
    string hall(n, 'A');
    vector<int> same(n);
    queue<int> waiting;
    for (int i = 0; i < n; i++) {
        same[i] = adj[i].size();
        if (same[i] > a[i]) waiting.push(i);
    }
    while (!waiting.empty()) {
        int v = waiting.front();  // viz: take
        waiting.pop();
        char old = hall[v];
        if (same[v] <= (old == 'A' ? a[v] : b[v])) continue;
        hall[v] = old == 'A' ? 'B' : 'A';
        same[v] = (int)adj[v].size() - same[v];
        for (int u : adj[v]) {
            if (hall[u] == old) {
                same[u]--;
            } else {
                same[u]++;
                if (same[u] > (hall[u] == 'A' ? a[u] : b[u])) waiting.push(u);
            }
        }
    }
    return hall;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(n);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    vector<pair<int, int>> edges(m);
    for (auto& [u, v] : edges) cin >> u >> v;
    cout << splitHalls(n, a, b, edges) << '\n';
    return 0;
}
