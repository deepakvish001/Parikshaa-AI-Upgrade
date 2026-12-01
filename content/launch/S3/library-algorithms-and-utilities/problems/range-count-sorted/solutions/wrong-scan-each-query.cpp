#include <bits/stdc++.h>
using namespace std;

// Bug (speed): right answers, but every query looks at all n amounts. With n = 1.5 * 10^5 and
// q = 1.4 * 10^5 that is 2.1 * 10^10 checks.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> vals(n);
    for (int &v : vals) cin >> v;
    string out;
    for (int j = 0; j < q; j++) {
        int l, r;
        cin >> l >> r;
        int cnt = 0;
        for (int v : vals)
            if (l <= v && v <= r) cnt++;
        out += to_string(cnt) + '\n';
    }
    cout << out;
    return 0;
}
