#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

// a is the oil of the fires around the ring. Return the expected sum modulo MOD.
long long expectedReport(const vector<long long>& a) {
    int n = a.size();
    vector<long long> inv(n + 2, 1), harmonic(n + 1, 0);
    for (int i = 2; i <= n; i++) inv[i] = (MOD - MOD / i) * inv[MOD % i] % MOD;
    for (int i = 1; i <= n; i++) harmonic[i] = (harmonic[i - 1] + inv[i]) % MOD;
    // fires strictly between the two, on the side with distance d
    auto inside = [&](int d) {
        return ((d - 1) * (inv[d + 1] - 2 * inv[n]) + 2 * (harmonic[n] - harmonic[n - d + 1])) % MOD;
    };
    long long alone = (1 + 2 * (harmonic[n] - 1) - (n - 1) * inv[n]) % MOD, squares = 0;
    for (long long x : a) squares += x * x;
    long long answer = alone * (squares % MOD) % MOD;
    for (int d = 1; d < n; d++) {
        long long together = (2 * (inv[d + 1] + inv[n - d + 1] - inv[n]) + inside(d) + inside(n - d)) % MOD;
        long long products = 0;
        for (int j = 0; j + d < n; j++) products += a[j] * a[j + d];
        answer = (answer + 2 * together * (products % MOD)) % MOD;  // viz: distance
    }
    return (answer + MOD) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << expectedReport(a) << '\n';
    return 0;
}
