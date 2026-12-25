#include <bits/stdc++.h>
using namespace std;

// parent[v] for v = 2..n; events are (type, v). Return the answers of the type 2 events.
vector<int> highestReach(int n, const vector<int>& parent, const vector<pair<int, int>>& events) {
    vector<vector<int>> kids(n + 1);
    for (int v = 2; v <= n; v++) kids[parent[v]].push_back(v);
    vector<int> order, st{1}, tin(n + 1), sz(n + 1, 1);
    while (!st.empty()) {
        int v = st.back();
        st.pop_back();
        order.push_back(v);
        tin[v] = order.size();
        for (int c : kids[v]) st.push_back(c);
    }
    for (int i = n - 1; i > 0; i--) sz[parent[order[i]]] += sz[order[i]];
    const int LOG = 16;
    vector<vector<int>> up(LOG, vector<int>(n + 1, 1));
    for (int v = 2; v <= n; v++) up[0][v] = parent[v];
    for (int j = 1; j < LOG; j++)
        for (int v = 1; v <= n; v++) up[j][v] = up[j - 1][up[j - 1][v]];
    vector<char> shut(n + 1, 0);
    vector<int> tree(n + 2, 0), answers;
    auto add = [&](int i, int change) {
        for (; i <= n; i += i & -i) tree[i] += change;  // viz: toggle
    };
    auto closedAbove = [&](int v) {
        int sum = 0;
        for (int i = tin[v]; i > 0; i &= i - 1) sum += tree[i];
        return sum;
    };
    for (auto [kind, v] : events) {
        if (kind == 1) {
            shut[v] ^= 1;
            int step = shut[v] ? 1 : -1;
            add(tin[v], step);
            add(tin[v] + sz[v], -step);
            continue;
        }
        int here = closedAbove(v), at = v;
        for (int j = LOG - 1; j >= 0; j--)
            if (closedAbove(up[j][at]) == here) at = up[j][at];
        answers.push_back(at);  // viz: drive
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
    vector<pair<int, int>> events(q);
    for (auto& [kind, v] : events) cin >> kind >> v;
    for (int a : highestReach(n, parent, events)) cout << a << '\n';
}
