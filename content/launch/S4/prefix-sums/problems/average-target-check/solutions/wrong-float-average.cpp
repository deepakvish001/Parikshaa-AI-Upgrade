#include <bits/stdc++.h>
using namespace std;

// Bug: works out the average as a float and compares it with k. A float keeps only about
// 7 digits, so near 10^9 it cannot tell 999999999.67 from 1000000000, and a range whose
// average is just under k gets YES.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> pre(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        pre[i] = pre[i - 1] + x;
    }
    string out;
    while (q--) {
        int l, r;
        long long k;
        cin >> l >> r >> k;
        long long total = pre[r] - pre[l - 1];
        float avg = (float)total / (r - l + 1);
        out += (avg >= k) ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
