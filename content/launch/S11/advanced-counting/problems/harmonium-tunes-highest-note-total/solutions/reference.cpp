#include <bits/stdc++.h>
using namespace std;

int peakTotal(int a, int b) {
    const long long mod = 1000000007;
    int n = a + b;
    vector<long long> fact(n + 1, 1), inv(n + 1, 1);
    for (int i = 1; i <= n; i++) {
        fact[i] = fact[i - 1] * i % mod;  // viz: fact
    }
    long long base = fact[n], e = mod - 2, r = 1;
    while (e > 0) {
        if (e & 1) r = r * base % mod;
        base = base * base % mod;
        e >>= 1;
    }
    inv[n] = r;
    for (int i = n; i >= 1; i--) inv[i - 1] = inv[i] * i % mod;
    long long total = 0;
    for (int h = 1; h <= a; h++) {
        int ups = max(a, b + h);
        total = (total + fact[n] * inv[ups] % mod * inv[n - ups]) % mod;  // viz: level
    }
    return (int)total;
}

int main() {
    int a, b;
    cin >> a >> b;
    cout << peakTotal(a, b) << '\n';
    return 0;
}
