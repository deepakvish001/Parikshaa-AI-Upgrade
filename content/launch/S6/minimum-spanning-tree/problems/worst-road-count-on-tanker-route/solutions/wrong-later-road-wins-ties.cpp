#include <bits/stdc++.h>
using namespace std;

int findRoot(vector<int>& parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

pair<int, int> joinParts(pair<int, int> a, pair<int, int> b) {
    if (a.first != b.first) return a.first > b.first ? a : b;
    return {a.first, a.second + b.second};
}

// roads are {u, v, c} in input order; queries are {a, b}. Return {cost, count} for each query.
vector<pair<int, int>> routeWorst(int n, vector<array<int, 3>>& roads, const vector<pair<int, int>>& queries) {
    reverse(roads.begin(), roads.end());
    stable_sort(roads.begin(), roads.end(), [](const array<int, 3>& a, const array<int, 3>& b) { return a[2] < b[2]; });
    vector<int> group(n + 1);
    iota(group.begin(), group.end(), 0);
    vector<vector<pair<int, int>>> adj(n + 1);
    for (auto& r : roads) {
        int x = findRoot(group, r[0]), y = findRoot(group, r[1]);
        if (x != y) {
            group[x] = y;
            adj[r[0]].push_back({r[1], r[2]});
            adj[r[1]].push_back({r[0], r[2]});
        }
    }
    const int LOG = 15;
    vector<int> depth(n + 1, 0);
    vector<vector<int>> up(LOG, vector<int>(n + 1, 1));
    vector<vector<pair<int, int>>> best(LOG, vector<pair<int, int>>(n + 1, {0, 0}));
    vector<pair<int, int>> stack = {{1, 0}};
    while (!stack.empty()) {
        auto [at, parent] = stack.back();
        stack.pop_back();
        for (auto& [other, c] : adj[at]) {
            if (other == parent) continue;
            depth[other] = depth[at] + 1;
            up[0][other] = at;
            best[0][other] = {c, 1};
            stack.push_back({other, at});
        }
    }
    for (int k = 1; k < LOG; k++)
        for (int i = 0; i <= n; i++) {
            up[k][i] = up[k - 1][up[k - 1][i]];
            best[k][i] = joinParts(best[k - 1][i], best[k - 1][up[k - 1][i]]);
        }
    vector<pair<int, int>> answers;
    for (auto [a, b] : queries) {
        pair<int, int> result = {0, 0};
        if (depth[a] < depth[b]) swap(a, b);
        for (int k = LOG - 1; k >= 0; k--)
            if ((depth[a] - depth[b]) >> k & 1) {
                result = joinParts(result, best[k][a]);
                a = up[k][a];
            }
        if (a != b) {
            for (int k = LOG - 1; k >= 0; k--)
                if (up[k][a] != up[k][b]) {
                    result = joinParts(result, joinParts(best[k][a], best[k][b]));
                    a = up[k][a];
                    b = up[k][b];
                }
            result = joinParts(result, joinParts(best[0][a], best[0][b]));
        }
        answers.push_back(result);  // viz: query
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    vector<pair<int, int>> queries(q);
    for (auto& p : queries) cin >> p.first >> p.second;
    for (auto& p : routeWorst(n, roads, queries)) cout << p.first << ' ' << p.second << '\n';
    return 0;
}
