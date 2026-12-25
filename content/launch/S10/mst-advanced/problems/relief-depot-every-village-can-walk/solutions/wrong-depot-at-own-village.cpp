#include <bits/stdc++.h>
using namespace std;

static int parentOf[15005];
static int root(int x) {
    while (parentOf[x] != x) x = parentOf[x] = parentOf[parentOf[x]];
    return x;
}
// s[0] and c[0] belong to village 1. Return the smallest total cost.
long long depotCost(int n, int m, const vector<int>& s, const vector<int>& c, const vector<int>& u, const vector<int>& v,
                    const vector<int>& w) {
    vector<int> low(n + 1), done(n + 1, 0);
    for (int j = 1; j <= n; j++) parentOf[j] = j, low[j] = c[j - 1];
    vector<pair<int, int>> roads(m), demand(n);
    for (int i = 0; i < m; i++) roads[i] = {w[i], i};
    for (int j = 0; j < n; j++) demand[j] = {s[j], j + 1};
    sort(roads.begin(), roads.end());
    sort(demand.begin(), demand.end());
    long long total = 0;
    int e = 0;
    for (auto [limit, j] : demand) {
        while (e < m && roads[e].first <= limit) {
            int i = roads[e++].second;
            int a = root(u[i]), b = root(v[i]);
            if (a != b) {
                parentOf[b] = a;
                low[a] = min(low[a], low[b]);
                done[a] |= done[b];
            }
        }
        int r = root(j);  // viz: village
        if (!done[r]) {
            done[r] = 1;
            total += c[j - 1];
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> s(n), c(n), u(m), v(m), w(m);
    for (int& t : s) cin >> t;
    for (int& t : c) cin >> t;
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i] >> w[i];
    cout << depotCost(n, m, s, c, u, v, w) << '\n';
    return 0;
}
