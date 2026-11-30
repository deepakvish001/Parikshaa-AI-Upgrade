#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<long long> a(n + 1, 0);   // a[1..n]; a[0] is not a shelf
    for (int i = 1; i <= n; i++) cin >> a[i];
    // Layer 1: the difference array of the updates. d[n + 1] catches an update that ends at shelf n.
    vector<long long> d(n + 2, 0), fin(n + 1, 0), pre(n + 1, 0);
    long long add = 0;
    while (m--) {
        int l, r;
        long long x;
        cin >> l >> r >> x;
        d[l] += x;
        d[r + 1] -= x;   // viz: update
    }
    // Layer 2: one pass turns d into the packets added to each shelf, gives the final stock fin[i],
    // and builds pre[i] = fin[1] + ... + fin[i] for the questions.
    for (int i = 1; i <= n; i++) {
        add += d[i];
        fin[i] = a[i] + add;
        pre[i] = pre[i - 1] + fin[i];   // viz: shelf
    }
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        long long ans = pre[r] - pre[l - 1];
        out += to_string(ans);   // viz: query
        out += '\n';
    }
    cout << out;
    return 0;
}
