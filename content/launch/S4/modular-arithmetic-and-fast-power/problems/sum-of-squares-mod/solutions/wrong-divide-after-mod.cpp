#include <bits/stdc++.h>
using namespace std;

// Mistake: takes the remainder of n(n + 1)(2n + 1) first and divides it by 6 afterwards. The
// remainder of a multiple of 6 need not be a multiple of 6, so "/ 6" now cuts off a fraction and
// gives a different number whenever the answer is at least about MOD / 6.
const long long MOD = 1000000007;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    for (int i = 0; i < q; i++) {
        long long n;
        cin >> n;
        long long a = n % MOD, b = (a + 1) % MOD, c = (2 * a + 1) % MOD;
        long long p = a * b % MOD * c % MOD;
        cout << p / 6 << "\n";
    }
    return 0;
}
