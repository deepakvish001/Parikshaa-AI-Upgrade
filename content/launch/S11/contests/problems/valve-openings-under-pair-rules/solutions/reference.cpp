#include <bits/stdc++.h>
using namespace std;

struct Rule { int type, u, v, c; };

vector<int> componentsOf(const vector<vector<int>>& adj) {
    int size = adj.size(), timer = 0, found = 0;
    vector<int> index(size, 0), low(size, 0), comp(size, -1), ptr(size, 0), stk, work;
    for (int root = 0; root < size; root++) {
        if (index[root]) continue;
        index[root] = low[root] = ++timer;
        stk.push_back(root);
        work.push_back(root);
        while (!work.empty()) {
            int x = work.back();
            if (ptr[x] < (int)adj[x].size()) {
                int y = adj[x][ptr[x]++];
                if (!index[y]) {
                    index[y] = low[y] = ++timer;
                    stk.push_back(y);
                    work.push_back(y);
                } else if (comp[y] < 0) low[x] = std::min(low[x], index[y]);
            } else {
                work.pop_back();
                if (!work.empty()) low[work.back()] = std::min(low[work.back()], low[x]);
                if (low[x] == index[x]) {
                    int y;
                    do {
                        y = stk.back();
                        stk.pop_back();
                        comp[y] = found;
                    } while (y != x);
                    found++;
                }
            }
        }
    }
    return comp;
}

// Return n openings, or an empty vector when none exist.
vector<int> valveSettings(int n, int k, const vector<Rule>& rules) {
    int width = k + 2;
    vector<vector<int>> adj(2 * n * width);
    auto on = [&](int i, int level) { return 2 * (i * width + std::min(std::max(level, 0), k + 1)); };
    auto either = [&](int a, int b) {
        adj[a ^ 1].push_back(b);
        adj[b ^ 1].push_back(a);
    };
    for (int i = 0; i < n; i++) {
        either(on(i, 0), on(i, 0));
        either(on(i, k + 1) ^ 1, on(i, k + 1) ^ 1);
        for (int level = 0; level <= k; level++) either(on(i, level + 1) ^ 1, on(i, level));
    }
    for (const Rule& r : rules) {
        int u = r.u - 1, v = r.v - 1;  // viz: rule
        for (int level = 0; level <= k; level++) {
            if (r.type == 1) either(on(u, level) ^ 1, on(v, r.c - level + 1) ^ 1);
            else if (r.type == 2) either(on(u, level + 1), on(v, r.c - level));
            else either(on(u, level) ^ 1, on(v, level - r.c));
        }
    }
    vector<int> comp = componentsOf(adj), values;
    for (int i = 0; i < n; i++) {
        int best = 0;
        for (int level = 0; level <= k + 1; level++) {
            int x = on(i, level);
            if (comp[x] == comp[x ^ 1]) return {};
            if (level <= k && comp[x] < comp[x ^ 1]) best = level;
        }
        values.push_back(best);  // viz: value
    }
    return values;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<Rule> rules(m);
    for (Rule& r : rules) cin >> r.type >> r.u >> r.v >> r.c;
    vector<int> values = valveSettings(n, k, rules);
    if (values.empty()) cout << "NO\n";
    else {
        cout << "YES\n";
        for (int i = 0; i < n; i++) cout << values[i] << (i + 1 < n ? ' ' : '\n');
    }
    return 0;
}
