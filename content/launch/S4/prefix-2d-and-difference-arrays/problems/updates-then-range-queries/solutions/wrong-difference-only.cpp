#include <bits/stdc++.h>
using namespace std;

// Bug: stops one layer short. It adds a[l] + ... + a[r] and then d[l] + ... + d[r] from a single
// prefix sum of d. But d[l] + ... + d[r] is (packets added to shelf r) - (packets added to shelf
// l - 1), not the packets added to all the shelves l..r.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<long long> preA(n + 1, 0), d(n + 2, 0), preD(n + 2, 0);
    for (int i = 1; i <= n; i++) {
        long long v;
        cin >> v;
        preA[i] = preA[i - 1] + v;
    }
    while (m--) {
        int l, r;
        long long x;
        cin >> l >> r >> x;
        d[l] += x;
        d[r + 1] -= x;
    }
    for (int i = 1; i <= n; i++) preD[i] = preD[i - 1] + d[i];
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        long long ans = (preA[r] - preA[l - 1]) + (preD[r] - preD[l - 1]);
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
