#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long p = 998244353;
    int n;
    cin >> n;
    vector<long long> c(n + 1, 0), e(n + 1, 0), h(n + 1, 0), f(n + 1, 1), inv(n + 1, 1), iv(n + 1, 1);
    for (int i = 1; i <= n; i++) cin >> c[i];
    for (int i = 1; i <= n; i++) cin >> e[i];
    for (int i = 2; i <= n; i++) iv[i] = (p - p / i) * iv[p % i] % p;
    for (int i = 1; i <= n; i++) f[i] = f[i - 1] * i % p, inv[i] = inv[i - 1] * iv[i] % p;
    h[0] = 1;
    for (int m = 1; m <= n; m++) {
        long long packed = 0, total = 0;
        for (int k = 1; k <= m; k++) packed = (packed + f[m - 1] * inv[k - 1] % p * inv[m - k] % p * c[k] % p * h[m - k]) % p;
        h[m] = packed;
        for (int k = 1; k <= m; k++) total = (total + f[m] * inv[k] % p * inv[m - k] % p * e[k] % p * h[m - k]) % p;
        cout << total << (m < n ? ' ' : '\n');
    }
}
