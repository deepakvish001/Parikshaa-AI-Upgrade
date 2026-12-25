#include <bits/stdc++.h>
using namespace std;

struct Clamp {
    int low = 0, high = 1000000000;  // turns x into min(max(x, low), high)
    int on(int x) const { return min(max(x, low), high); }
    bool decides(int need) const { return low >= need || high < need; }
};

Clamp both(const Clamp& a, const Clamp& b) { return {b.on(a.low), b.on(a.high)}; }

// orders[i] = {k, l, r, b}, k = 1 is fill and k = 2 is drain. Return the q totals.
vector<long long> totalsWithoutOne(const vector<int>& h, const vector<array<int, 4>>& orders) {
    int n = h.size(), q = orders.size(), size2 = 1;
    while (size2 < q) size2 *= 2;
    vector<Clamp> tree(2 * size2);
    vector<vector<pair<int, Clamp>>> opens(n + 2);
    for (int i = 0; i < q; i++) {
        auto [k, l, r, b] = orders[i];
        Clamp now;
        if (k == 1) now.low = b;
        else now.high = b;
        opens[l].push_back({i, now});
        opens[r + 1].push_back({i, Clamp()});
    }
    vector<long long> change(q, 0);
    long long total = 0;
    for (int well = 1; well <= n; well++) {
        for (auto& [i, now] : opens[well]) {
            int at = i + size2;
            tree[at] = now;
            for (at /= 2; at; at /= 2) tree[at] = both(tree[2 * at], tree[2 * at + 1]);
        }
        int x = h[well - 1], v = tree[1].on(x);
        total += v;  // viz: well
        for (int need : {v, v + 1}) {
            // the last order that alone decides whether the water is at least need
            if (!tree[1].decides(need)) continue;
            int at = 1;
            while (at < size2) at = tree[2 * at + 1].decides(need) ? 2 * at + 1 : 2 * at;
            int order = at - size2;
            if (order >= q || orders[order][1] > well || orders[order][2] < well) break;
            Clamp rest;  // all the other orders together
            for (; at > 1; at /= 2) rest = at & 1 ? both(tree[at ^ 1], rest) : both(rest, tree[at ^ 1]);
            change[order] += rest.on(x) - v;
        }
    }
    for (long long& c : change) c += total;
    return change;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    vector<array<int, 4>> orders(q);
    for (auto& o : orders) cin >> o[0] >> o[1] >> o[2] >> o[3];
    for (long long x : totalsWithoutOne(h, orders)) cout << x << ' ';
    cout << '\n';
    return 0;
}
