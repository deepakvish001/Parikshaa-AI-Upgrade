#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n + 1), pre(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    // pre[i] = a[1] + ... + a[i]; pre[0] = 0 stands for "no days".
    for (int i = 1; i <= n; i++) {
        pre[i] = pre[i - 1] + a[i];   // viz: pre
    }
    string out;
    out.reserve(4 * (size_t)q);
    while (q--) {
        int l, r;
        long long k;   // long long: k * length can reach 2 * 10^13
        cin >> l >> r >> k;
        long long total = pre[r] - pre[l - 1];
        long long need = k * (r - l + 1);
        out += (total >= need) ? "YES\n" : "NO\n";   // viz: ask
    }
    cout << out;
    return 0;
}
