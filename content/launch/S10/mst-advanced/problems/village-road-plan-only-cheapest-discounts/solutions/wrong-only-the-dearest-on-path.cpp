#include <bits/stdc++.h>
using namespace std;

static int jumpTo[30005];
static int root(int x) {
    while (jumpTo[x] != x) x = jumpTo[x] = jumpTo[jumpTo[x]];
    return x;
}
// the first n - 1 roads are the plan. Return the smallest total lowering.
long long discountTotal(int n, int m, const vector<int>& u, const vector<int>& v, const vector<int>& w) {
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        adj[u[i]].push_back({v[i], i});
        adj[v[i]].push_back({u[i], i});
    }
    vector<int> up(n + 1, 0), depth(n + 1, 0), cost(n + 1, 0), order{1};
    for (int h = 0; h < (int)order.size(); h++) {
        int x = order[h];
        for (auto [y, i] : adj[x])
            if (y != up[x]) {
                up[y] = x;
                depth[y] = depth[x] + 1;
                cost[y] = w[i];
                order.push_back(y);
            }
    }
    for (int i = 0; i <= n; i++) jumpTo[i] = i;
    vector<pair<int, int>> extra;
    for (int i = n - 1; i < m; i++) extra.push_back({w[i], i});
    sort(extra.begin(), extra.end());
    long long total = 0;
    for (auto [price, i] : extra) {
        int a = u[i], b = v[i], best = 0;
        while (a != b) {
            if (depth[a] < depth[b]) swap(a, b);
            if (!best || cost[a] > cost[best]) best = a;
            a = up[a];
        }
        if (cost[best] >= price) {
            total += cost[best] - price + 1;
            cost[best] = price - 1;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> u(m), v(m), w(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i] >> w[i];
    cout << discountTotal(n, m, u, v, w) << '\n';
    return 0;
}
