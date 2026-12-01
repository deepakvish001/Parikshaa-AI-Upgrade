#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// Wrong: adds the exact values and takes % only at the very end. T(n) passes
// 2^63 near n = 74, so the sum overflows long long: undefined behaviour.
long long tribMod(int n) {
    if (n < 3) return (n == 0) ? 0 : 1;
    long long a = 0, b = 1, c = 1;
    for (int i = 3; i <= n; i++) {
        long long nxt = a + b + c;
        a = b;
        b = c;
        c = nxt;
    }
    return c % MOD;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        cout << tribMod(n) << "\n";
    }
    return 0;
}
