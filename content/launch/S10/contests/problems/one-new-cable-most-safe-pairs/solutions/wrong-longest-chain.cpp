#include <bits/stdc++.h>
using namespace std;

long long safestPairs(int n, const vector<pair<int, int>>& cables) {
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int e = 0; e < (int)cables.size(); e++) {
        auto [u, v] = cables[e];
        adj[u].push_back({v, e});
        adj[v].push_back({u, e});
    }
    vector<int> tin(n + 1), low(n + 1), par(n + 1), used(n + 1, -1), at(n + 1), order{1}, stk{1};
    tin[1] = low[1] = 1;
    while (!stk.empty()) {
        int v = stk.back();
        if (at[v] < (int)adj[v].size()) {
            auto [u, e] = adj[v][at[v]++];
            if (e == used[v]) continue;
            if (tin[u]) {
                low[v] = min(low[v], tin[u]);
            } else {
                order.push_back(u);
                tin[u] = low[u] = order.size();
                par[u] = v;
                used[u] = e;
                stk.push_back(u);
            }
        } else {
            stk.pop_back();
            if (par[v]) low[par[v]] = min(low[par[v]], low[v]);
        }
    }
    vector<int> comp(n + 1), size;
    vector<vector<int>> tree;
    for (int v : order) {
        if (low[v] == tin[v]) {
            comp[v] = size.size();
            size.push_back(0);
            tree.emplace_back();
            if (v != 1) {
                tree[comp[par[v]]].push_back(comp[v]);
                tree[comp[v]].push_back(comp[par[v]]);
            }
        } else {
            comp[v] = comp[par[v]];
        }
        size[comp[v]] += 1;  // viz: piece
    }
    long long already = 0, best = 0;
    for (long long s : size) already += s * (s - 1) / 2;
    int k = size.size();
    {
        vector<int> prev(k, -1), dist(k, -1);
        int end = 0;
        for (int round = 0; round < 2; round++) {
            dist.assign(k, -1);
            prev.assign(k, -1);
            vector<int> line{end};
            dist[end] = 0;
            for (size_t i = 0; i < line.size(); i++)
                for (int u : tree[line[i]])
                    if (dist[u] < 0) {
                        dist[u] = dist[line[i]] + 1;
                        prev[u] = line[i];
                        line.push_back(u);
                    }
            end = line.back();
        }
        long long sum = 0, sq = 0;
        for (int v = end; v >= 0; v = prev[v]) {
            sum += size[v];
            sq += (long long)size[v] * size[v];
        }
        return already + (sum * sum - sq) / 2;
    }
    vector<char> done(k, 0);
    vector<int> todo{0}, below(k), heavy(k), from(k);
    while (!todo.empty()) {
        int start = todo.back();
        todo.pop_back();
        vector<int> nodes{start};
        from[start] = -1;
        for (size_t i = 0; i < nodes.size(); i++) {
            int v = nodes[i];
            below[v] = 1;
            heavy[v] = 0;
            for (int u : tree[v])
                if (u != from[v] && !done[u]) {
                    from[u] = v;
                    nodes.push_back(u);
                }
        }
        int total = nodes.size(), centre = -1;
        for (int i = total - 1; i >= 0; i--) {
            int v = nodes[i], p = from[v];
            if (centre < 0 && max(heavy[v], total - below[v]) * 2 <= total) centre = v;
            if (p >= 0) {
                below[p] += below[v];
                heavy[p] = max(heavy[p], below[v]);
            }
        }
        done[centre] = 1;
        long long extra = size[centre];
        vector<vector<pair<long long, long long>>> branches;
        vector<long long> xs;
        for (int first : tree[centre]) {
            if (done[first]) continue;
            todo.push_back(first);
            vector<pair<long long, long long>> ends;
            vector<tuple<int, int, long long, long long>> walk{{first, centre, size[first], 0}};
            for (size_t i = 0; i < walk.size(); i++) {
                auto [v, p, s, q] = walk[i];
                bool leaf = true;
                for (int u : tree[v])
                    if (u != p && !done[u]) {
                        leaf = false;
                        walk.emplace_back(u, v, s + size[u], q + s * size[u]);
                    }
                if (leaf && tree[v].size() == 1) {
                    ends.push_back({s, q});
                    xs.push_back(s);
                }
            }
            branches.push_back(move(ends));
        }
        if (branches.empty()) continue;
        sort(xs.begin(), xs.end());
        xs.erase(unique(xs.begin(), xs.end()), xs.end());
        int len = xs.size();
        vector<long long> slope(4 * len, 0), base(4 * len, 0);
        for (auto& ends : branches) {
            for (auto [s, q] : ends) {
                int lo = 0, hi = len - 1, node = 1;
                long long top = 0;
                while (true) {
                    top = max(top, slope[node] * s + base[node]);
                    if (lo == hi) break;
                    int mid = (lo + hi) / 2;
                    if (s <= xs[mid]) node = 2 * node, hi = mid;
                    else node = 2 * node + 1, lo = mid + 1;
                }
                best = max(best, top + q + extra * s);
            }
            for (auto [s, q] : ends) {
                long long a = s, b = q + extra * s;
                int lo = 0, hi = len - 1, node = 1;
                while (true) {
                    int mid = (lo + hi) / 2;
                    if (a * xs[mid] + b > slope[node] * xs[mid] + base[node]) {
                        swap(a, slope[node]);
                        swap(b, base[node]);
                    }
                    if (lo == hi) break;
                    if (a * xs[lo] + b > slope[node] * xs[lo] + base[node]) node = 2 * node, hi = mid;
                    else node = 2 * node + 1, lo = mid + 1;
                }
            }
        }
    }
    return already + best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> cables(m);
    for (auto& [u, v] : cables) cin >> u >> v;
    cout << safestPairs(n, cables) << '\n';
    return 0;
}
