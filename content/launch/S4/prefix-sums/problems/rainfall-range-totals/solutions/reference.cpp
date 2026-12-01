#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    // a[1..n] are the days; a[0] is unused, so day i is a[i].
    vector<long long> a(n + 1, 0), pre(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    // pre[i] = litres of days 1..i. A total can reach 10^5 * 10^9 = 10^14, so long long.
    for (int i = 1; i <= n; i++) {
        pre[i] = pre[i - 1] + a[i];   // viz: build
    }
    string out;
    out.reserve((size_t)q * 16);
    for (int k = 0; k < q; k++) {
        int l, r;
        cin >> l >> r;
        long long total = pre[r] - pre[l - 1];
        out += to_string(total);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
