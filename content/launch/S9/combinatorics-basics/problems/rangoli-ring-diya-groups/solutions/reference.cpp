#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;
const int TOP = 1000001;
static long long fact[TOP], invFact[TOP], inverse_[TOP];

void build() {
    fact[0] = fact[1] = invFact[0] = invFact[1] = inverse_[1] = 1;
    for (int i = 2; i < TOP; i++) {
        inverse_[i] = (MOD - MOD / i) * inverse_[MOD % i] % MOD;
        fact[i] = fact[i - 1] * i % MOD;
        invFact[i] = invFact[i - 1] * inverse_[i] % MOD;
    }
}

long long choose(int a, int b) {
    if (b < 0 || b > a) return 0;
    return fact[a] * invFact[b] % MOD * invFact[a - b] % MOD;
}

long long countRings(int n, int m, int b) {
    if (m == 0) return b == 0 ? 1 : 0;
    if (m == n) return b == 1 ? 1 : 0;
    if (b == 0) return 0;
    return n * inverse_[b] % MOD * choose(m - 1, b - 1) % MOD * choose(n - m - 1, b - 1) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    build();
    int t;
    cin >> t;
    while (t--) {
        int n, m, b;
        cin >> n >> m >> b;
        cout << countRings(n, m, b) << '\n';  // viz: ask
    }
    return 0;
}
