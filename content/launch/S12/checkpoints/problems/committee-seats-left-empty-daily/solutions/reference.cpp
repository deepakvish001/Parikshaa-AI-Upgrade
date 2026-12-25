#include <bits/stdc++.h>
using namespace std;

// changes holds {t, k, c}. Return one number for each change.
vector<long long> emptySeats(int n, int m, vector<int> a, vector<int> b, const vector<array<int, 3>>& changes) {
    vector<int> atLeast(n + 2, 0), members(m + 2, 0);
    for (int x : b) atLeast[x]++;
    for (int v = n; v >= 0; v--) atLeast[v] += atLeast[v + 1];
    for (int x : a) members[x]++;
    for (int v = m; v >= 0; v--) members[v] += members[v + 1];
    int size = 1;
    while (size < m) size *= 2;
    vector<long long> best(2 * size, -(long long)1e18), lazy(2 * size, 0);
    vector<int> order(b);
    sort(order.rbegin(), order.rend());
    long long shortfall = 0;
    for (int t = 1; t <= m; t++) {
        shortfall += order[t - 1] - members[t];
        best[size + t - 1] = shortfall;  // viz: start
    }
    for (int node = size - 1; node > 0; node--) best[node] = ::max(best[2 * node], best[2 * node + 1]);
    auto addFrom = [&](int t, int c) {
        int node = size + t - 1;
        best[node] += c;
        lazy[node] += c;
        while (node > 1) {
            if (!(node & 1)) {
                best[node + 1] += c;
                lazy[node + 1] += c;
            }
            node >>= 1;
            best[node] = ::max(best[2 * node], best[2 * node + 1]) + lazy[node];
        }
    };
    vector<long long> answers;
    for (auto [kind, k, c] : changes) {
        k--;
        if (kind == 1) {
            int old = a[k];
            a[k] = old + c;
            addFrom(c > 0 ? old + 1 : old, -c);
        } else {
            int old = b[k], t;
            b[k] = old + c;
            if (c > 0) t = atLeast[old + 1]++ + 1;
            else t = atLeast[old]--;
            addFrom(t, c);
        }
        answers.push_back(::max(0LL, best[1]));  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> a(n), b(m);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    vector<array<int, 3>> changes(q);
    for (auto& ch : changes) cin >> ch[0] >> ch[1] >> ch[2];
    for (long long x : emptySeats(n, m, a, b, changes)) cout << x << '\n';
    return 0;
}
