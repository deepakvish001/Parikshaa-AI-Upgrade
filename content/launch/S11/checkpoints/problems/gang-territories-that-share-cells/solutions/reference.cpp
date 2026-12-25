#include <bits/stdc++.h>
using namespace std;

static vector<int> up, depthOf, headOf;

static int meet(int a, int b) {
    while (headOf[a] != headOf[b]) {
        if (depthOf[headOf[a]] < depthOf[headOf[b]]) swap(a, b);
        a = up[headOf[a]];
    }
    return depthOf[a] < depthOf[b] ? a : b;
}
long long clashingPairs(int n, const vector<pair<int, int>>& edges, const vector<vector<int>>& gangs) {
    vector<vector<int>> near(n + 1);
    for (auto [u, v] : edges) near[u].push_back(v), near[v].push_back(u);
    up.assign(n + 1, 0), depthOf.assign(n + 1, 0), headOf.assign(n + 1, 0);
    vector<int> order(1, 1), size(n + 1, 1), heavy(n + 1, 0), visit(n + 1, 0);
    for (size_t i = 0; i < order.size(); i++) {
        int u = order[i];
        for (int v : near[u])
            if (v != up[u]) up[v] = u, depthOf[v] = depthOf[u] + 1, order.push_back(v);
    }
    for (int i = n - 1; i > 0; i--) {
        int u = order[i], p = up[u];
        size[p] += size[u];
        if (!heavy[p] || size[u] > size[heavy[p]]) heavy[p] = u;
    }
    vector<int> todo(1, 1);
    headOf[1] = 1;
    int clock = 0;
    while (!todo.empty()) {
        int u = todo.back();
        todo.pop_back();
        visit[u] = clock++;
        for (int v : near[u])
            if (v != up[u] && v != heavy[u]) headOf[v] = v, todo.push_back(v);
        if (heavy[u]) headOf[heavy[u]] = headOf[u], todo.push_back(heavy[u]);
    }
    vector<int> cover(n + 1, 0), tops(n + 1, 0), heads;
    for (const auto& gang : gangs) {
        vector<int> cells = gang;
        sort(cells.begin(), cells.end(), [&](int a, int b) { return visit[a] < visit[b]; });
        int top = cells[0];
        cover[cells[0]]++;
        for (size_t i = 1; i < cells.size(); i++) {
            int c = meet(cells[i - 1], cells[i]);
            cover[cells[i]]++;
            cover[c]--;
            if (depthOf[c] < depthOf[top]) top = c;
        }
        cover[up[top]]--;  // viz: mark
        tops[top]++;
        heads.push_back(top);
    }
    for (int i = n - 1; i > 0; i--) cover[up[order[i]]] += cover[order[i]];
    long long total = 0;
    for (int top : heads) {
        total += cover[top] - 1;  // viz: count
    }
    for (long long t : tops) total -= t * (t - 1) / 2;
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> edges(n - 1);
    for (auto& [u, v] : edges) cin >> u >> v;
    vector<vector<int>> gangs(m);
    for (auto& gang : gangs) {
        int k;
        cin >> k;
        gang.resize(k);
        for (int& c : gang) cin >> c;
    }
    cout << clashingPairs(n, edges, gangs) << '\n';
    return 0;
}
