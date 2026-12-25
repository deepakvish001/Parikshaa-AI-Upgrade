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
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, L;
    cin >> n >> m >> L;
    vector<long long> f(n), g(m);
    for (auto& v : f) cin >> v;
    for (auto& v : g) cin >> v;
    long long low = power(g[0], P - 2), high = power(g[m - 1], P - 2);
    for (int s = 0; s < L; s++) {
        long long x = f[s] * low % P;
        for (int j = 0; j < m; j++) f[s + j] = (f[s + j] - x * g[j] % P + P) % P;
    }
    for (int s = n - m; s >= L; s--) {
        long long x = f[s + m - 1] * high % P;
        for (int j = 0; j < m; j++) f[s + j] = (f[s + j] - x * g[j] % P + P) % P;
    }
    for (int i = L; i < L + m - 1; i++) cout << f[i] << ' ';
    cout << '\n';
}
