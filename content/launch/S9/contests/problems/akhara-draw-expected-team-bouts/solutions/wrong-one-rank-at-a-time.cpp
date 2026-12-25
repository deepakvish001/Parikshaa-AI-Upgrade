#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;
long long power(long long b, long long e) {
    long long out = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) out = out * b % MOD;
    return out;
}
// q pairs of ranks l[i]..r[i] in a draw of 2^n wrestlers. Return the q answers modulo 998244353.
vector<int> expectedBouts(int n, int q, const vector<int>& l, const vector<int>& r) {
    int size = 1 << n;
    vector<long long> fact(size + 1, 1), back(size + 1, 1);
    for (int i = 1; i <= size; i++) fact[i] = fact[i - 1] * i % MOD;
    back[size] = power(fact[size], MOD - 2);
    for (int i = size; i > 0; i--) back[i - 1] = back[i] * i % MOD;
    auto choose = [&](int a, int b) -> long long {
        if (b < 0 || b > a) return 0;
        return fact[a] * back[b] % MOD * back[a - b] % MOD;
    };
    vector<long long> over(n);
    for (int k = 0; k < n; k++) over[k] = power(choose(size - 1, (1 << k) - 1), MOD - 2);
    vector<int> out(q);
    for (int i = 0; i < q; i++) {
        long long total = 0;
        for (int k = 0; k < n; k++) {
            int m = (1 << k) - 1;
            long long ways = 0;
            for (int x = l[i]; x <= r[i]; x++) ways = (ways + choose(size - x, m)) % MOD;
            total = (total + ways * over[k]) % MOD;  // viz: round
        }
        out[i] = total;
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> l(q), r(q);
    for (int i = 0; i < q; i++) cin >> l[i] >> r[i];
    for (int v : expectedBouts(n, q, l, r)) cout << v << '\n';
    return 0;
}
