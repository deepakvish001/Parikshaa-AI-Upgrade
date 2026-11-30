#include <bits/stdc++.h>
using namespace std;

// Bug: pre[i] is the total of the first i jars, so it needs n + 1 slots (pre[0] .. pre[n]),
// but the vector has only n. Every question with r = n reads pre[n], 1 slot past the end:
// no crash, just whatever bytes lie behind the vector, so the total is garbage.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n), pre(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int i = 1; i < n; i++) pre[i] = pre[i - 1] + a[i - 1];
    string out;
    for (int j = 0; j < q; j++) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            int p;
            cin >> p;
            out += to_string(a[p - 1]);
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
