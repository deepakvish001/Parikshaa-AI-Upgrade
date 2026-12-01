#include <bits/stdc++.h>
using namespace std;

// Mistake: adds the n + 1 terms one by one. Correct, and nothing overflows (term, total < MOD),
// but n can be 10^18 terms.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long MOD = 1000000007;
    int q;
    cin >> q;
    while (q--) {
        long long r, n;
        cin >> r >> n;
        r %= MOD;
        long long total = 0, term = 1;
        for (long long i = 0; i <= n; i++) {
            total = (total + term) % MOD;
            term = term * r % MOD;
        }
        cout << total << "\n";
    }
    return 0;
}
