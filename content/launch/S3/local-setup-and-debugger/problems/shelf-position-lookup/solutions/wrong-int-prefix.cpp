#include <bits/stdc++.h>
using namespace std;

// Bug: the running totals are int. Each price fits, but 3 prices of 10^9 already pass
// 2147483647, the total wraps around, and a long range prints a wrong (often negative) number.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n + 1, 0), pre(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        cin >> a[i];
        pre[i] = pre[i - 1] + a[i];
    }
    string out;
    for (int j = 0; j < q; j++) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            int p;
            cin >> p;
            out += to_string(a[p]);
        } else {
            int l, r;
            cin >> l >> r;
            out += to_string(pre[r] - pre[l - 1]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
