#include <bits/stdc++.h>
using namespace std;

const int MOD = 1000000007;

// Wrong: takes % after every multiply, but in int. n * rest can be about
// 5000 * 10^9, far above 2^31 - 1, so the product overflows (undefined behaviour).
int factMod(int n) {
    if (n <= 1) return 1;
    int rest = factMod(n - 1);
    return n * rest % MOD;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        cout << factMod(n) << '\n';
    }
    return 0;
}
