#include <bits/stdc++.h>
using namespace std;

// Correct but slow: every visitor looks at every show. With 36000 shows and 72000 visitors that is
// about 2.6 * 10^9 checks.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> l(n), r(n);
    for (int i = 0; i < n; i++) cin >> l[i] >> r[i];
    string out;
    for (int j = 0; j < q; j++) {
        long long t;
        cin >> t;
        long long best = LLONG_MAX;
        for (int i = 0; i < n; i++)
            if (l[i] <= t && t <= r[i]) best = min(best, r[i] - l[i] + 1);
        out += to_string(best == LLONG_MAX ? -1 : best);
        out += '\n';
    }
    cout << out;
    return 0;
}
