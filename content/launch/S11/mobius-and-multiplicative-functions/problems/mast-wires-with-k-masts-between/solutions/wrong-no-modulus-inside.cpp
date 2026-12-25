#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
static long long s0[1000001], s1[1000001], s2[1000001];

void build() {
    static bool ready = false;
    if (ready) return;
    ready = true;
    const int L = 1000000;
    vector<int> mu(L + 1, 0);
    mu[1] = 1;
    for (int d = 1; d <= L; d++)
        for (int x = 2 * d; x <= L; x += d) mu[x] -= mu[d];
    for (int d = 1; d <= L; d++) {
        s0[d] = s0[d - 1] + mu[d];
        s1[d] = ((s1[d - 1] + (long long)mu[d] * d) % MOD + MOD) % MOD;
        s2[d] = ((s2[d - 1] + (long long)mu[d] * d % MOD * d) % MOD + MOD) % MOD;
    }
}
long long countWires(long long n, long long m, long long k) {
    build();
    long long g = k + 1;
    long long axis = (n * max(m - g, 0LL) + m * max(n - g, 0LL)) % MOD;  // viz: axis
    long long a = (n - 1) / g, b = (m - 1) / g;
    long long slant = 0, end = min(a, b);
    for (long long d = 1; d <= end;) {
        long long x = a / d, y = b / d;
        long long last = min(a / x, b / y);
        long long t = x * (x + 1) / 2 % MOD, u = y * (y + 1) / 2 % MOD;
        long long first = (long long)((unsigned long long)(x * y) * (unsigned long long)n * (unsigned long long)m % MOD);
        long long second = g * ((x * n % MOD * u + y * m % MOD * t) % MOD) % MOD;
        long long third = g * g % MOD * t % MOD * u % MOD;
        slant += first * ((s0[last] - s0[d - 1] + MOD) % MOD) % MOD;  // viz: block
        slant -= second * ((s1[last] - s1[d - 1] + MOD) % MOD) % MOD;
        slant += third * ((s2[last] - s2[d - 1] + MOD) % MOD) % MOD;
        slant = (slant % MOD + MOD) % MOD;
        d = last + 1;
    }
    return (axis + 2 * slant) % MOD;
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        long long n, m, k;
        cin >> n >> m >> k;
        cout << countWires(n, m, k) << '\n';
    }
    return 0;
}
