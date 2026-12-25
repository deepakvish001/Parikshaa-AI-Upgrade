#include <bits/stdc++.h>
using namespace std;
const long long P = 998244353;
long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % P)
        if (e & 1) r = r * b % P;
    return r;
}
int main() {
    int n;
    cin >> n;
    vector<long long> c(n), a(n, 0);
    for (auto& v : c) cin >> v;
    int t = 0;
    while (t < n && c[t] == 0) t++;
    if (t < n) {
        if (t % 2 || power(c[t], (P - 1) / 2) != 1) { puts("-1"); return 0; }
        int m = 23;
        long long z = power(3, 119), u = power(c[t], 119), r = power(c[t], 60);
        while (u != 1) {
            int i = 0;
            for (long long v = u; v != 1; v = v * v % P) i++;
            long long b = power(z, 1LL << (m - i - 1));
            m = i;
            z = b * b % P;
            u = u * z % P;
            r = r * b % P;
        }
        int s = t / 2;
        a[s] = min(r, P - r);
        long long half = power(2 * a[s], P - 2);
        for (int k = 1; k < n - t; k++) {
            long long rest = c[t + k];
            for (int i = 1; i < k; i++) rest = (rest - a[s + i] * a[s + k - i] % P + P) % P;
            a[s + k] = rest * half % P;
        }
    }
    for (int i = 0; i < n; i++) printf("%lld ", a[i]);
    puts("");
}
