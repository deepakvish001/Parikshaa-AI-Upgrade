#include <bits/stdc++.h>
using namespace std;

const int MOD = 998244353;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// Forward transform leaves the values in bit-reversed order; the inverse reads that order.
void ntt(vector<int>& a, bool inverse) {
    int n = a.size();
    vector<int> w(n);
    for (int h = 1; h < n; h *= 2) {
        long long step = power(3, (MOD - 1) / (2 * h)), cur = 1;
        if (inverse) step = power(step, MOD - 2);
        for (int j = 0; j < h; j++, cur = cur * step % MOD) w[h + j] = cur;
    }
    for (int k = 1; k < n; k *= 2) {
        int h = inverse ? k : n / (2 * k);
        for (int s = 0; s < n; s += 2 * h)
            for (int j = 0; j < h; j++) {
                int u = a[s + j], v = a[s + j + h];
                if (inverse) v = (long long)v * w[h + j] % MOD;
                int sum = u + v >= MOD ? u + v - MOD : u + v;
                int dif = u - v < 0 ? u - v + MOD : u - v;
                a[s + j] = sum;
                a[s + j + h] = inverse ? dif : (long long)dif * w[h + j] % MOD;
            }
    }
}

vector<int> multiply(vector<int> a, vector<int> b) {
    int size = a.size() + b.size() - 1, n = 1;
    while (n < size) n *= 2;
    a.resize(n);
    b.resize(n);
    ntt(a, false);
    ntt(b, false);
    long long scale = power(n, MOD - 2);
    for (int i = 0; i < n; i++) a[i] = (long long)a[i] * b[i] % MOD * scale % MOD;
    ntt(a, true);
    a.resize(size);
    return a;
}

// Return for k = 1..n the sum of (max - min)^2 over all k singers, modulo MOD.
vector<int> spreadTotals(vector<int> a) {
    int n = a.size();
    sort(a.begin(), a.end());
    for (int& x : a) x %= MOD;
    vector<int> cross = multiply(a, vector<int>(a.rbegin(), a.rend()));
    vector<long long> squares(n + 1, 0), fact(n + 1, 1), inv(n + 1, 1);
    for (int i = 0; i < n; i++) squares[i + 1] = (squares[i] + (long long)a[i] * a[i]) % MOD;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    vector<int> weighted(n, 0), back(n);
    for (int d = 1; d < n; d++) {
        long long pairs = (squares[n] - squares[d] + squares[n - d] - 2LL * cross[n - 1 + d]) % MOD;
        weighted[d] = (pairs + MOD) % MOD * fact[d - 1] % MOD;  // viz: distance
    }
    for (int i = 0; i < n; i++) back[i] = inv[n - 1 - i];
    vector<int> joined = multiply(weighted, back), out(n, 0);
    for (int k = 2; k <= n; k++) out[k - 1] = joined[k - 1 + n - 1] * inv[k - 2] % MOD;
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    for (int x : spreadTotals(a)) cout << x << ' ';
    cout << '\n';
    return 0;
}
