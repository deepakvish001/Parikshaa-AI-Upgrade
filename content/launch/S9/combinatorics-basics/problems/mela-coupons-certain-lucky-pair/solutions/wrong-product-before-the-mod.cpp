#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// Return {coupons to pull or -1, number of largest dull sets mod MOD}.
pair<long long, long long> couponDraw(long long n, long long m) {
    long long full = n / m, rest = n % m;
    long long size = 0, ways = 1;
    if (full > 0) {
        size = 1;
        ways = full % MOD;
    }
    for (long long r = 1; 2 * r < m; r++) {
        long long a = full + (r <= rest ? 1 : 0);
        long long b = full + (m - r <= rest ? 1 : 0);
        size += a > b ? a : b;  // viz: group
        if (a == b && a > 0) ways = ways * 2 % MOD;
    }
    if (m % 2 == 0) {
        long long middle = full + (m / 2 <= rest ? 1 : 0);
        if (middle > 0) {
            size += 1;
            ways = (long long)((unsigned long long)ways * (unsigned long long)middle) % MOD;
        }
    }
    long long need = size == n ? -1 : size + 1;
    return {need, ways};
}

int main() {
    long long n, m;
    cin >> n >> m;
    auto [need, ways] = couponDraw(n, m);
    cout << need << ' ' << ways << '\n';
    return 0;
}
