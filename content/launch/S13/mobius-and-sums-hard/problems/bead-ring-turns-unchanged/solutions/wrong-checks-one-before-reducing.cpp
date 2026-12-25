#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long power(long long b, long long e) {
    long long r = 1;
    for (b %= MOD; e > 0; e >>= 1, b = b * b % MOD) {
        if (e & 1) r = r * b % MOD;
    }
    return r;
}

// k + k^2 + ... + k^x
long long powers(long long k, long long x, long long back) {
    if (back < 0) return x % MOD;
    return (power(k, x + 1) - k + MOD) % MOD * back % MOD;
}

// Return the sum of quiet turns over all patterns of length 1..n, modulo MOD.
long long quietTurns(long long n, long long k) {
    bool one = k == 1;
    k %= MOD;
    long long back = one ? -1 : power(k - 1 + MOD, MOD - 2);
    int size = (int)min(n, (long long)pow((double)n, 2.0 / 3) + 1);
    vector<int> phi(size + 1);
    for (int i = 0; i <= size; i++) phi[i] = i;
    for (int p = 2; p <= size; p++) {
        if (phi[p] != p) continue;
        for (int j = p; j <= size; j += p) phi[j] -= phi[j] / p;
    }
    vector<long long> small(size + 1, 0);
    for (int i = 1; i <= size; i++) small[i] = small[i - 1] + phi[i];
    int far = (int)(n / size);
    vector<long long> big(far + 1, 0);  // big[j] = phi(1) + ... + phi(n / j)
    for (int j = far; j >= 1; j--) {
        long long x = n / j;
        long long s = (long long)sqrt((double)x);
        while (s * s > x) s--;
        while ((s + 1) * (s + 1) <= x) s++;
        long long value = x * (x + 1) / 2 + s * small[s];
        for (long long v = 1; v <= s; v++) value -= phi[v] * (x / v);
        for (long long i = 2; i <= s; i++) value -= j * i <= far ? big[j * i] : small[x / i];
        big[j] = value;
    }
    long long total = 0, before = 0;
    for (long long left = 1; left <= n;) {
        long long v = n / left, right = n / v;
        long long upto = right <= size ? small[right] : big[v];
        total = (total + (upto - before) % MOD * powers(k, v, back)) % MOD;  // viz: block
        before = upto;
        left = right + 1;
    }
    return total;
}

int main() {
    long long n, k;
    cin >> n >> k;
    cout << quietTurns(n, k) << '\n';
    return 0;
}
