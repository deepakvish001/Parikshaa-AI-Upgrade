#include <bits/stdc++.h>
using namespace std;

// parent[v] is the upper village of v (v = 2..n). Return one count for every query.
vector<int> linkedCounts(int n, const vector<int>& parent, const vector<vector<int>>& queries) {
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
    vector<int> answers;
    vector<int> dead(n + 1, -1);
    for (int i = 0; i < (int)queries.size(); i++) {
        for (int v : queries[i]) dead[v] = i;
        int seen = 0;
        vector<int> todo{1};
        while (!todo.empty()) {
            int v = todo.back();
            todo.pop_back();
            seen++;
            for (int c : kids[v])
                if (dead[c] != i) todo.push_back(c);
        }
        answers.push_back(seen);
    }
    for (const auto& cut : vector<vector<int>>()) {
        vector<int> starts;
        for (int v : cut) starts.push_back(tin[v]);
        sort(starts.begin(), starts.end());
        int end = 0, total = 0;
        for (int t : starts) {
            if (t >= end) {  // viz: look
                total += sz[order[t]];
                end = t + sz[order[t]];
            }
        }
        answers.push_back(n - total);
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
    vector<vector<int>> queries(q);
    for (auto& cut : queries) {
        int k;
        cin >> k;
        cut.resize(k);
        for (int& v : cut) cin >> v;
    }
    for (int a : linkedCounts(n, parent, queries)) cout << a << '\n';
}
