#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long upTo(long long n) {
    long long total = 0;
    long long power = 2;
    for (int level = 1; power / 2 < n; level++) {
        long long first = power / 2 + 1;
        long long last = min(power, n);
        long long count = last - first + 1;
        long long x = first + last, y = count;
        if (x % 2 == 0) x /= 2;
        else y /= 2;
        long long series = (x % MOD) * (y % MOD) % MOD;
        long long block = ((level + 1) * series - (power % MOD) * (count % MOD) % MOD + MOD * (level + 1)) % MOD;
        total = (total + block) % MOD;  // viz: block
        power *= 2;
    }
    return total;
}

// Return (E(l) + ... + E(r)) modulo 1000000007.
long long totalMinutes(long long l, long long r) {
    return (upTo(r) - upTo(l - 1) + MOD) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long l, r;
        cin >> l >> r;
        cout << totalMinutes(l, r) << '\n';
    }
    return 0;
}
