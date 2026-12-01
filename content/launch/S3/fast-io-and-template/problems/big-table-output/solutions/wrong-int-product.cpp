#include <bits/stdc++.h>
using namespace std;

// Bug: the values are kept in int, and a[i] * b[j] is computed in int BEFORE it is stored in the
// long long v. 1000000 * 1000000 = 10^12 does not fit in 32 bits, so the cell comes out as a
// wrapped (often negative) number, even though v itself is long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(m);
    for (auto &x : a) cin >> x;
    for (auto &x : b) cin >> x;
    string out;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            long long v = a[i] * b[j];
            if (j > 0) out += ' ';
            out += to_string(v);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
