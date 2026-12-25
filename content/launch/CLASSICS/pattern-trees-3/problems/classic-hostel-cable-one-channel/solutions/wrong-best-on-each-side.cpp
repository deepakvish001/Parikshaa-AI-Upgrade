#include <bits/stdc++.h>
using namespace std;

struct Cable {
    int a, b, c;
};

// queries holds pairs {u, v}. Return one answer a query.
vector<int> fewestChanges(int n, const vector<Cable>& cables, const vector<pair<int, int>>& queries) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (const Cable& e : cables) {
        near[e.a].push_back({e.b, e.c});
        near[e.b].push_back({e.a, e.c});
    }
    int levels = 1;
    while ((1 << levels) <= n) levels++;
    vector<vector<int>> table(levels, vector<int>(n + 1, 1));
    vector<int> depth(n + 1, 0), order = {1};
    vector<array<int, 41>> cnt(n + 1);
    cnt[1].fill(0);
    for (size_t i = 0; i < order.size(); i++) {
        int room = order[i];
        for (auto [other, c] : near[room]) {
            if (other == table[0][room]) continue;
            table[0][other] = room;
            depth[other] = depth[room] + 1;
            cnt[other] = cnt[room];
            cnt[other][c]++;
            order.push_back(other);
        }
    }
    for (int j = 1; j < levels; j++) {
        for (int v = 0; v <= n; v++) table[j][v] = table[j - 1][table[j - 1][v]];
    }
    auto meet = [&](int x, int y) {
        if (depth[x] < depth[y]) swap(x, y);
        int gap = depth[x] - depth[y];
        for (int j = 0; j < levels; j++) {
            if ((gap >> j) & 1) x = table[j][x];
        }
        if (x == y) return x;
        for (int j = levels - 1; j >= 0; j--) {
            if (table[j][x] != table[j][y]) {
                x = table[j][x];
                y = table[j][y];
            }
        }
        return table[0][x];
    };
    vector<int> answers;
    for (auto [u, v] : queries) {
        int top = meet(u, v);
        int length = depth[u] + depth[v] - 2 * depth[top];  // viz: meet
        int left = 0, right = 0;
        for (int c = 1; c <= 40; c++) {
            left = max(left, cnt[u][c] - cnt[top][c]);
            right = max(right, cnt[v][c] - cnt[top][c]);
        }
        int best = left + right;
        answers.push_back(length - best);  // viz: keep
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<Cable> cables(n - 1);
    for (Cable& e : cables) cin >> e.a >> e.b >> e.c;
    vector<pair<int, int>> queries(q);
    for (auto& [u, v] : queries) cin >> u >> v;
    for (int x : fewestChanges(n, cables, queries)) cout << x << '\n';
    return 0;
}
