#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    cin >> m >> q;
    vector<long long> c(m);
    for (auto& x : c) cin >> x;
    sort(c.begin(), c.end());
    vector<long long> pre(m + 1, 0);
    for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + c[i];
    string out;
    for (int j = 0; j < q; j++) {
        long long g;
        cin >> g;
        // Slow idea: try T = 1, 2, 3, ... with the right check and stop at the first T that fails.
        // Correct, but the answer can be 10^13 hours, and every hour is 1 more check.
        long long T = 0;
        while (true) {
            long long t = T + 1;
            long long k = lower_bound(c.begin(), c.end(), t) - c.begin();
            long long full = m - k;
            if (!(full >= g || pre[k] + t * full >= g * t)) break;
            T = t;
        }
        out += to_string(T);
        out += '\n';
    }
    cout << out;
    return 0;
}
