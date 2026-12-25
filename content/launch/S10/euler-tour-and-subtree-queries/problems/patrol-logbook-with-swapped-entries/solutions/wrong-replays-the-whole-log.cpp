#include <bits/stdc++.h>
using namespace std;

// parent[v] for v = 2..n; swaps are 1-based (i, j). Return 1 or 0 for every swap.
vector<int> checkLog(int n, const vector<int>& parent, vector<int> log, const vector<pair<int, int>>& swaps) {
    vector<vector<int>> kids(n + 1);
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
    auto breaks = [&](int k) {
        int p = parent[log[k + 1]], a = log[k];
        return !(p != 0 && tin[p] <= tin[a] && tin[a] < tin[p] + sz[p]);
    };
    int bad = 0;
    for (int k = 0; k + 1 < n; k++) bad += breaks(k);
    vector<int> answers;
    for (auto [i, j] : swaps) {
        int a = i - 1, b = j - 1;
        int near[4] = {a - 1, a, b - 1, b};
        sort(near, near + 4);
        int m = unique(near, near + 4) - near;
        for (int t = 0; t < m; t++)
            if (near[t] >= 0 && near[t] < n - 1) bad -= breaks(near[t]);
        swap(log[a], log[b]);
        for (int t = 0; t < m; t++)
            if (near[t] >= 0 && near[t] < n - 1) bad += breaks(near[t]);  // viz: pair
        bad = 0;
        for (int k = 0; k + 1 < n; k++) bad += breaks(k);
        answers.push_back(bad == 0);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), log(n);
    for (int v = 2; v <= n; v++) cin >> parent[v];
    for (int& v : log) cin >> v;
    vector<pair<int, int>> swaps(q);
    for (auto& [i, j] : swaps) cin >> i >> j;
    for (int a : checkLog(n, parent, log, swaps)) cout << (a ? "YES\n" : "NO\n");
}
