#include <bits/stdc++.h>
using namespace std;

static const int LOG = 14;
static int up[LOG][15005], best[LOG][15005], depthOf[15005], tin[15005], sizeOf[15005], idx[15005];
static int lca(int x, int y) {
    if (depthOf[x] < depthOf[y]) swap(x, y);
    for (int k = LOG - 1; k >= 0; k--)
        if (depthOf[x] - (1 << k) >= depthOf[y]) x = up[k][x];
    if (x == y) return x;
    for (int k = LOG - 1; k >= 0; k--)
        if (up[k][x] != up[k][y]) x = up[k][x], y = up[k][y];
    return up[0][x];
}
static int dearest(int x, int top) {
    int result = 0;
    for (int k = LOG - 1; k >= 0; k--)
        if (depthOf[x] - (1 << k) >= depthOf[top]) result = max(result, best[k][x]), x = up[k][x];
    return result;
}
// old tunnels u, v, w; offer j owns the next k[j] entries of a and c.
// Return the q smallest total costs.
vector<long long> joinCosts(int n, int q, const vector<int>& u, const vector<int>& v, const vector<int>& w,
                            const vector<int>& k, const vector<int>& a, const vector<int>& c) {
    vector<vector<pair<int, int>>> adj(n + 1);
    long long base = 0;
    for (int i = 0; i < n - 1; i++) {
        adj[u[i]].push_back({v[i], w[i]});
        adj[v[i]].push_back({u[i], w[i]});
        base += w[i];
    }
    vector<int> order, stack{1};
    for (int x = 0; x <= n; x++) up[0][x] = 1, best[0][x] = 0, depthOf[x] = 0, sizeOf[x] = 1;
    while (!stack.empty()) {
        int x = stack.back();
        stack.pop_back();
        tin[x] = order.size();
        order.push_back(x);
        for (auto [y, cost] : adj[x])
            if (y != up[0][x]) {
                up[0][y] = x;
                best[0][y] = cost;
                depthOf[y] = depthOf[x] + 1;
                stack.push_back(y);
            }
    }
    for (int i = n - 1; i > 0; i--) sizeOf[up[0][order[i]]] += sizeOf[order[i]];
    for (int lv = 1; lv < LOG; lv++)
        for (int x = 0; x <= n; x++) {
            up[lv][x] = up[lv - 1][up[lv - 1][x]];
            best[lv][x] = max(best[lv - 1][x], best[lv - 1][up[lv - 1][x]]);
        }
    auto earlier = [](int x, int y) { return tin[x] < tin[y]; };
    vector<long long> out;
    int at = 0;
    for (int j = 0; j < q; j++) {
        vector<int> nodes(a.begin() + at, a.begin() + at + k[j]);
        sort(nodes.begin(), nodes.end(), earlier);
        int marked = nodes.size();
        for (int i = 0; i + 1 < marked; i++) nodes.push_back(lca(nodes[i], nodes[i + 1]));
        sort(nodes.begin(), nodes.end(), earlier);
        nodes.erase(unique(nodes.begin(), nodes.end()), nodes.end());
        int hamlet = nodes.size();
        for (int i = 0; i < hamlet; i++) idx[nodes[i]] = i;
        vector<array<int, 3>> edges;
        for (int i = at; i < at + k[j]; i++) edges.push_back({c[i], idx[a[i]], hamlet});
        at += k[j];
        long long total = base;
        vector<int> chain;
        for (int x : nodes) {
            while (!chain.empty() && tin[x] >= tin[chain.back()] + sizeOf[chain.back()]) chain.pop_back();
            if (!chain.empty()) {
                int weight = dearest(x, chain.back());
                total -= weight;
                edges.push_back({weight, idx[x], idx[chain.back()]});
            }
            chain.push_back(x);
        }
        vector<int> dsu(hamlet + 1);
        iota(dsu.begin(), dsu.end(), 0);
        sort(edges.begin(), edges.end());
        for (auto [weight, x, y] : edges) {
            while (dsu[x] != x) x = dsu[x] = dsu[dsu[x]];
            while (dsu[y] != y) y = dsu[y] = dsu[dsu[y]];
            if (x != y) dsu[x] = y, total += weight;
        }
        out.push_back(total);  // viz: offer
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> u(n - 1), v(n - 1), w(n - 1), k(q), a, c;
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i] >> w[i];
    for (int j = 0; j < q; j++) {
        cin >> k[j];
        for (int i = 0; i < k[j]; i++) {
            int x, cost;
            cin >> x >> cost;
            a.push_back(x);
            c.push_back(cost);
        }
    }
    for (long long t : joinCosts(n, q, u, v, w, k, a, c)) cout << t << '\n';
    return 0;
}
