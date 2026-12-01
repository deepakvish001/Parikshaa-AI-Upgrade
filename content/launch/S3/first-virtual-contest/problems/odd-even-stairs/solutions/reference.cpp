#include <bits/stdc++.h>
using namespace std;

// k jumps of 1 reach step k, and each 3-jump adds 2 more, so the reachable steps are
// k, k + 2, ..., 3k. YES iff k <= n <= 3k and n - k is even. 3k is up to 3 * 10^9: long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int tc = 0; tc < t; tc++) {
        long long n, k;
        cin >> n >> k;
        long long extra = n - k;                                               // viz: extra
        bool ok = extra >= 0 && extra % 2 == 0 && extra / 2 <= k;
        out += ok ? "YES\n" : "NO\n";                                          // viz: answer
    }
    cout << out;
    return 0;
}
