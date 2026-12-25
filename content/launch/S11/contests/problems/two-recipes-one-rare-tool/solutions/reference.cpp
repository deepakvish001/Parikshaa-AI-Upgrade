#include <bits/stdc++.h>
using namespace std;

struct Recipe {
    int h;
    vector<int> tools;
};

static bool consistent(int size, const vector<pair<int, int>>& edges) {
    vector<int> head(size, -1), nxt(edges.size()), to(edges.size());
    for (size_t e = 0; e < edges.size(); e++) {
        to[e] = edges[e].second;
        nxt[e] = head[edges[e].first];
        head[edges[e].first] = e;
    }
    vector<int> seen(size, 0), low(size, 0), comp(size, 0), at(head), stack, work;
    int clock = 0, found = 0;
    for (int root = 0; root < size; root++) {
        if (seen[root]) continue;
        seen[root] = low[root] = ++clock;
        stack.push_back(root);
        work.push_back(root);
        while (!work.empty()) {
            int u = work.back();
            if (at[u] >= 0) {
                int v = to[at[u]];
                at[u] = nxt[at[u]];
                if (!seen[v]) {
                    seen[v] = low[v] = ++clock;
                    stack.push_back(v);
                    work.push_back(v);
                } else if (!comp[v]) low[u] = min(low[u], seen[v]);
                continue;
            }
            work.pop_back();
            if (!work.empty()) low[work.back()] = min(low[work.back()], low[u]);
            if (low[u] == seen[u]) {
                found++;
                while (true) {
                    int v = stack.back();
                    stack.pop_back();
                    comp[v] = found;
                    if (v == u) break;
                }
            }
        }
    }
    for (int x = 0; x < size; x += 2)
        if (comp[x] == comp[x + 1]) return false;
    return true;
}
static bool possible(int n, const vector<Recipe>& recipes, const vector<vector<int>>& users, int limit) {
    vector<pair<int, int>> edges;
    int size = 2 * n;
    for (int lit = 0; lit < 2 * n; lit++)
        if (recipes[lit].h > limit) edges.push_back({lit, lit ^ 1});
    for (const auto& lits : users) {
        if (lits.size() < 2) continue;
        int before = lits[0];
        for (size_t i = 1; i < lits.size(); i++) {
            int lit = lits[i], some = size;
            size += 2;
            edges.push_back({before, lit ^ 1});
            edges.push_back({lit, before ^ 1});
            edges.push_back({before, some});
            edges.push_back({some ^ 1, before ^ 1});
            edges.push_back({lit, some});
            edges.push_back({some ^ 1, lit ^ 1});
            before = some;
        }
    }
    return consistent(size, edges);
}
// recipes[2*i] and recipes[2*i+1] belong to blacksmith i. Return the hours, or -1.
int shortestDay(int n, int m, const vector<Recipe>& recipes) {
    vector<vector<int>> users(m + 1);
    vector<int> values;
    for (int lit = 0; lit < 2 * n; lit++) {
        for (int t : recipes[lit].tools) users[t].push_back(lit);
        values.push_back(recipes[lit].h);
    }
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    int lo = 0, hi = values.size();
    while (lo < hi) {
        int mid = (lo + hi) / 2;  // viz: mid
        if (possible(n, recipes, users, values[mid])) hi = mid;  // viz: yes
        else lo = mid + 1;  // viz: no
    }
    return lo < (int)values.size() ? values[lo] : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<Recipe> recipes(2 * n);
    for (auto& r : recipes) {
        int k;
        cin >> r.h >> k;
        r.tools.resize(k);
        for (int& t : r.tools) cin >> t;
    }
    cout << shortestDay(n, m, recipes) << '\n';
    return 0;
}
