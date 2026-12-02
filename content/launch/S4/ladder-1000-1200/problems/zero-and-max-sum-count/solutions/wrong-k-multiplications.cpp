#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: multiplies k times. With k up to 10^18 the loop never ends
// in time (even k = 10^10 is far too many steps).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n, k;
        cin >> n >> k;
        const long long MOD = 1000000007LL;
        long long base = n % MOD, ans = 1;
        for (long long i = 0; i < k; i++) ans = ans * base % MOD;
        cout << ans << "\n";
    }
    return 0;
}
