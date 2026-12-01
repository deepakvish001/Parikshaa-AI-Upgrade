#include <bits/stdc++.h>
using namespace std;

// Both vectors are 1-based, so both get n + 1 slots: a[1..n] are the prices, pre[0] = 0 and
// pre[i] = a[1] + ... + a[i]. The total of jars l..r is pre[r] - pre[l - 1]. The totals reach
// 2 * 10^14, so they are long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n + 1, 0), pre(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        cin >> a[i];
        pre[i] = pre[i - 1] + a[i];                                            // viz: build
    }
    string out;
    for (int j = 0; j < q; j++) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            int p;
            cin >> p;
            out += to_string(a[p]);                                            // viz: point
        } else {
            int l, r;
            cin >> l >> r;
            out += to_string(pre[r] - pre[l - 1]);                             // viz: range
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
