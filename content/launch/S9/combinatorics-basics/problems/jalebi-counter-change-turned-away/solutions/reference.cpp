#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// Return the number of turned away buyers, added over all queues, mod MOD.
long long turnedAway(long long n, long long m, long long f) {
    long long last = m - f - 1;
    if (last < 0) return 0;
    long long len = n + m;
    long long top = last < n ? last : n;
    vector<long long> inv(top + 2, 1);
    for (long long i = 2; i <= top; i++) inv[i] = MOD - (MOD / i) * inv[MOD % i] % MOD;
    long long term = 1, total = 0;
    for (long long j = 0; j <= top; j++) {
        if (j) term = term * (len - j + 1) % MOD * inv[j] % MOD;
        total = (total + term) % MOD;  // viz: level
    }
    return (total + term * (last - top)) % MOD;
}

int main() {
    long long n, m, f;
    cin >> n >> m >> f;
    cout << turnedAway(n, m, f) << '\n';
    return 0;
}
