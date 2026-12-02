#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long power_mod(long long base, long long exp, long long m) {
    long long result = 1 % m;
    base %= m;
    while (exp > 0) {
        if (exp & 1) result = result * base % m;
        base = base * base % m;
        exp >>= 1;
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long a, b, c;
        cin >> a >> b >> c;
        long long base = a % MOD;
        long long ans;
        if (base == 0) {
            ans = 0;   // Mistake: forgets that b^c can be 0 (b = 0, c >= 1), and 0^0 = 1
        } else {
            long long e = power_mod(b, c, MOD - 1);
            ans = power_mod(base, e, MOD);
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
