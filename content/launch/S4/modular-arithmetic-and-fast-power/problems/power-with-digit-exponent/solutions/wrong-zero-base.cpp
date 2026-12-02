#include <bits/stdc++.h>
using namespace std;

// Mistake: reduces the exponent mod MOD - 1 for every base. For a = 0 that is not allowed: when
// b is a positive multiple of MOD - 1 the reduced exponent is 0, and the program prints
// 0^0 = 1 instead of 0^b = 0.
const long long MOD = 1000000007;

long long power_mod(long long a, long long e) {
    long long result = 1;
    a %= MOD;
    while (e > 0) {
        if (e & 1) result = result * a % MOD;
        a = a * a % MOD;
        e >>= 1;
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    for (int i = 0; i < q; i++) {
        long long a;
        string b;
        cin >> a >> b;
        long long e = 0;
        for (char ch : b) e = (e * 10 + (ch - '0')) % (MOD - 1);
        cout << power_mod(a, e) << "\n";
    }
    return 0;
}
