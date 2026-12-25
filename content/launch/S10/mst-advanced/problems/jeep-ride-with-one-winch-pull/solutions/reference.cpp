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
// Return the smallest engine strength of every trip, -1 when impossible.
vector<int> winchStrength(int n, int m, int q, const vector<int>& u, const vector<int>& v, const vector<int>& w,
                          const vector<int>& a, const vector<int>& b) {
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
    int base = 1;
    while (base < n) base *= 2;
    vector<vector<int>> tree(2 * base);
    for (int i = 0; i < m; i++) {
        tree[base + pos[u[i]]].push_back(pos[v[i]]);
        tree[base + pos[v[i]]].push_back(pos[u[i]]);
    }
    for (int k = 2 * base - 1; k > 0; k--) {
        if (k < base) {
            tree[k] = tree[2 * k];
            tree[k].insert(tree[k].end(), tree[2 * k + 1].begin(), tree[2 * k + 1].end());
        }
        sort(tree[k].begin(), tree[k].end());
    }
    auto block = [&](int p, int s) {
        int left = p, right = p;
        for (int k = (int)table.size() - 1; k >= 0; k--) {
            int size = 1 << k;
            if (left >= size && table[k][left - size] <= s) left -= size;
            if (right < (int)table[k].size() && table[k][right] <= s) right += size;
        }
        return make_pair(left, right);
    };
    auto between = [&](int l1, int r1, int l2, int r2) {
        auto hit = [&](int k) {
            auto it = lower_bound(tree[k].begin(), tree[k].end(), l2);
            return it != tree[k].end() && *it <= r2;
        };
        for (int lo = l1 + base, hi = r1 + base + 1; lo < hi; lo >>= 1, hi >>= 1) {
            if (lo & 1) {
                if (hit(lo)) return true;
                lo++;
            }
            if (hi & 1) {
                if (hit(--hi)) return true;
            }
        }
        return false;
    };
    auto possible = [&](int pa, int pb, int s) {
        auto [l1, r1] = block(pa, s);
        if (l1 <= pb && pb <= r1) return true;
        auto [l2, r2] = block(pb, s);
        return between(l1, r1, l2, r2);
    };
    vector<int> out;
    for (int j = 0; j < q; j++) {
        int pa = pos[a[j]], pb = pos[b[j]], answer = -1;
        if (possible(pa, pb, 0))
            answer = 0;
        else if (m && possible(pa, pb, roads[m - 1].first)) {
            int lo = 0, hi = m - 1;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (possible(pa, pb, roads[mid].first)) hi = mid;
                else lo = mid + 1;
            }
            answer = roads[lo].first;
        }
        out.push_back(answer);  // viz: trip
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> u(m), v(m), w(m), a(q), b(q);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i] >> w[i];
    for (int j = 0; j < q; j++) cin >> a[j] >> b[j];
    for (int t : winchStrength(n, m, q, u, v, w, a, b)) cout << t << '\n';
    return 0;
}
