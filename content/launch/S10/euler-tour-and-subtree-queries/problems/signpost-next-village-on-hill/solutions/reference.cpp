#include <bits/stdc++.h>
using namespace std;

// parent[v] is the upper village of v (v = 2..n). Return one village for every query (u, t).
vector<int> nextVillages(int n, const vector<int>& parent, const vector<pair<int, int>>& queries) {
    vector<vector<int>> kids(n + 1), down(n + 1);
    for (int v = 2; v <= n; v++) kids[parent[v]].push_back(v);
    vector<int> order, st{1}, tin(n + 1), sz(n + 1, 1);
    while (!st.empty()) {
        int v = st.back();
        st.pop_back();
        tin[v] = order.size();
        order.push_back(v);
        for (int c : kids[v]) st.push_back(c);
    }
    for (int i = n - 1; i > 0; i--) sz[parent[order[i]]] += sz[order[i]];
    for (int i = 1; i < n; i++) down[parent[order[i]]].push_back(order[i]);
    vector<int> answers;
    for (auto [u, t] : queries) {
        if (u == t) {
            answers.push_back(u);
        } else if (!(tin[u] < tin[t] && tin[t] < tin[u] + sz[u])) {
            answers.push_back(parent[u]);  // viz: up
        } else {
            int low = 0, high = (int)down[u].size() - 1;
            while (low < high) {
                int mid = (low + high + 1) / 2;
                if (tin[down[u][mid]] <= tin[t]) low = mid;
                else high = mid - 1;
            }
            answers.push_back(down[u][low]);  // viz: down
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0);
    for (int v = 2; v <= n; v++) cin >> parent[v];
    vector<pair<int, int>> queries(q);
    for (auto& [u, t] : queries) cin >> u >> t;
    for (int a : nextVillages(n, parent, queries)) cout << a << '\n';
}
