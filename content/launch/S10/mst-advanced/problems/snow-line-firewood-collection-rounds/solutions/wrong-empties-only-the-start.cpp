#include <bits/stdc++.h>
using namespace std;

static int dsu[15005], headOf[15005], tailOf[15005], nxtOf[15005], afterW[15005];
static int root(int t) {
    while (dsu[t] != t) t = dsu[t] = dsu[dsu[t]];
    return t;
}
static void join(int p, int r, int weight) {
    afterW[tailOf[p]] = weight;
    nxtOf[tailOf[p]] = headOf[r];
    tailOf[p] = tailOf[r];
    dsu[r] = p;
}
// a, u, v, w, type, x, y start at index 0; villages are 1..n.
// Return the answers of the type 2 events in order.
vector<long long> collectWood(int n, int m, int q, const vector<int>& a, const vector<int>& u, const vector<int>& v,
                              const vector<int>& w, const vector<int>& type, const vector<int>& x, const vector<int>& y) {
    for (int t = 0; t <= n; t++) dsu[t] = headOf[t] = tailOf[t] = t, nxtOf[t] = 0, afterW[t] = 2000000000;
    vector<pair<int, int>> roads(m);
    for (int i = 0; i < m; i++) roads[i] = {w[i], i};
    sort(roads.begin(), roads.end());
    for (auto [weight, i] : roads) {
        int p = root(u[i]), r = root(v[i]);
        if (p != r) join(p, r, weight);
    }
    int first = root(1);
    for (int t = 1; t <= n; t++)
        if (root(t) == t && t != first) join(first, t, 2000000000);
    vector<int> pos(n + 1), order;
    for (int t = headOf[first]; t; t = nxtOf[t]) pos[t] = order.size(), order.push_back(t);
    vector<vector<int>> table(1);
    for (int i = 0; i + 1 < n; i++) table[0].push_back(afterW[order[i]]);
    for (int step = 1; 2 * step <= n - 1; step *= 2) {
        const vector<int>& row = table.back();
        vector<int> up(row.size() - step);
        for (size_t i = 0; i < up.size(); i++) up[i] = max(row[i], row[i + step]);
        table.push_back(up);
    }
    vector<long long> stock(n), out;
    set<int> full;
    for (int i = 0; i < n; i++) {
        stock[i] = a[order[i] - 1];
        if (stock[i]) full.insert(i);
    }
    for (int i = 0; i < q; i++) {
        int p = pos[x[i]];  // viz: event
        if (type[i] == 1) {
            if (stock[p] == 0) full.insert(p);
            stock[p] += y[i];
            continue;
        }
        int power = y[i], left = p, right = p;
        for (int k = (int)table.size() - 1; k >= 0; k--) {
            int size = 1 << k;
            if (left >= size && table[k][left - size] <= power) left -= size;
            if (right < (int)table[k].size() && table[k][right] <= power) right += size;
        }
        long long total = 0;
        auto it = full.lower_bound(left);
        while (it != full.end() && *it <= right) {
            total += stock[*it];
            ++it;
        }
        if (stock[p]) stock[p] = 0, full.erase(p);
        out.push_back(total);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> a(n), u(m), v(m), w(m), type(q), x(q), y(q);
    for (int& t : a) cin >> t;
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i] >> w[i];
    for (int i = 0; i < q; i++) cin >> type[i] >> x[i] >> y[i];
    for (long long t : collectWood(n, m, q, a, u, v, w, type, x, y)) cout << t << '\n';
    return 0;
}
