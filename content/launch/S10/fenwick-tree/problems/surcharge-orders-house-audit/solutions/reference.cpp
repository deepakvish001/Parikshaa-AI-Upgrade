#include <bits/stdc++.h>
using namespace std;

// orders[t] is {l, r, x}; asks[k] is {i, a, b}. Return one answer per ask.
vector<long long> houseCharges(int n, const vector<array<int, 3>>& orders, const vector<array<int, 3>>& asks) {
    int m = orders.size(), q = asks.size();
    vector<vector<pair<int, int>>> events(m + 1);
    for (int k = 0; k < q; k++) {
        events[asks[k][2]].push_back({k, 1});
        events[asks[k][1] - 1].push_back({k, -1});
    }
    vector<long long> tree(n + 2, 0);
    vector<long long> out(q, 0);
    for (int t = 1; t <= m; t++) {
        int left = orders[t - 1][0], right = orders[t - 1][1], x = orders[t - 1][2];
        for (int at = left; at <= n; at += at & -at) tree[at] += x;
        for (int at = right + 1; at <= n; at += at & -at) tree[at] -= x;
        for (auto [k, sign] : events[t]) {
            long long value = 0;
            for (int at = asks[k][0]; at > 0; at -= at & -at) value += tree[at];
            out[k] += sign * value;  // viz: take
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<array<int, 3>> orders(m), asks(q);
    for (auto& o : orders) cin >> o[0] >> o[1] >> o[2];
    for (auto& a : asks) cin >> a[0] >> a[1] >> a[2];
    for (long long x : houseCharges(n, orders, asks)) cout << x << '\n';
    return 0;
}
