#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long p = 998244353;
    int n;
    cin >> n;
    vector<long long> g(n + 1, 1), c(n + 1, 0), inv(n + 1, 1), f(n + 1, 1), iv(n + 1, 1);
    for (int i = 1; i <= n; i++) cin >> g[i];
    for (int i = 2; i <= n; i++) iv[i] = (p - p / i) * iv[p % i] % p;
    for (int i = 1; i <= n; i++) f[i] = f[i - 1] * i % p, inv[i] = inv[i - 1] * iv[i] % p;
    for (int m = 1; m <= n; m++) {
        long long rest = 0, pairs = 0;
        for (int k = 1; k < m; k++) {
            long long choose = f[m - 1] * inv[k - 1] % p * inv[m - k] % p;
            rest = (rest + choose * c[k] % p * g[m - k]) % p;
        }
        c[m] = (g[m] - rest + p) % p;
        for (int k = 1; k < m; k++) pairs = (pairs + f[m - 1] * inv[k - 1] % p * inv[m - k] % p * c[k] % p * c[m - k]) % p;
        cout << pairs << (m < n ? ' ' : '\n');
    }
}
