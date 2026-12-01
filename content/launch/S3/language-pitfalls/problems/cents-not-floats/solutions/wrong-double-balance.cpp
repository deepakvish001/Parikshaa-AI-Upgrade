#include <bits/stdc++.h>
using namespace std;

// Keeps rupees in a double. 0.1, 0.2 and 0.3 have no exact binary form, so 0.1 + 0.2 is not
// 0.3 and the == count misses balances. Near 10^15 rupees a double has steps of 0.125, so even
// the printed sums lose paise.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<double> pre(n + 1, 0.0);
    map<double, int> seen;
    string t;
    for (int i = 1; i <= n; i++) {
        cin >> t;
        pre[i] = pre[i - 1] + stod(t);
        seen[pre[i]]++;
    }
    string out;
    char buf[64];
    for (int k = 0; k < q; k++) {
        int type;
        cin >> type;
        if (type == 1) {
            int l, r;
            cin >> l >> r;
            snprintf(buf, sizeof buf, "%.2f", pre[r] - pre[l - 1]);
            out += buf;
        } else {
            cin >> t;
            auto it = seen.find(stod(t));
            out += to_string(it == seen.end() ? 0 : it->second);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
