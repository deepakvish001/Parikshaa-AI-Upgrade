#include <bits/stdc++.h>
using namespace std;
const long long P = 998244353;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long f0;
    cin >> n >> f0;
    vector<long long> g(n + 1), e(n + 1), f(n + 1);
    for (int i = 1; i <= n; i++) cin >> g[i];
    for (int i = 1; i <= n; i++) cin >> e[i];
    f[0] = f0;
    for (int i = 1; i <= n; i++) {
        long long r = 0;
        for (int k = 1; k <= i; k++) r = (r + g[k] * f[i - k]) % P;
        f[i] = r % 2 == 0 ? (r + e[i]) % P : r * e[i] % P;
    }
    for (auto v : f) cout << v << ' ';
    cout << '\n';
}
