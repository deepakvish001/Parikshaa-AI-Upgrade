#include <bits/stdc++.h>
using namespace std;

// Contest mistake: n and k fit in int, so the check uses int. But 3 * k is computed in int
// too, and for k above 715827882 it overflows (in practice it wraps to a negative number).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int tc = 0; tc < t; tc++) {
        int n, k;
        cin >> n >> k;
        bool ok = k <= n && n <= 3 * k && (n - k) % 2 == 0;
        out += ok ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
