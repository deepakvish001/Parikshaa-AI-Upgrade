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

vector<long long> fact, inv;

vector<int> productOf(const vector<int>& counts, const vector<int>& total, int lo, int hi) {
    if (hi - lo == 1) {
        int c = counts[lo];
        vector<int> poly(c + 1, 0);
        for (int b = 1; b <= c; b++) poly[b] = fact[c - 1] * inv[b - 1] % MOD * inv[c - b] % MOD * inv[b] % MOD;
        return poly;
    }
    int mid = lower_bound(total.begin() + lo + 1, total.begin() + hi - 1, (total[lo] + total[hi]) / 2) - total.begin();
    vector<int> a = productOf(counts, total, lo, mid), b = productOf(counts, total, mid, hi);
    if ((long long)a.size() * b.size() > 3000) return multiply(a, b);
    vector<int> out(a.size() + b.size() - 1, 0);
    for (size_t i = 0; i < a.size(); i++)
        for (size_t j = 0; j < b.size(); j++) out[i + j] = (out[i + j] + (long long)a[i] * b[j]) % MOD;
    return out;
}

// Return the number of programmes with exactly K repeats, for K = 0..n-1.
vector<int> neighbourCounts(const vector<int>& counts) {
    vector<int> total(1, 0);
    for (int c : counts) total.push_back(total.back() + c);
    int n = total.back();
    fact.assign(n + 1, 1);
    inv.assign(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    vector<int> blocks = productOf(counts, total, 0, counts.size());
    vector<int> weighted(n), signs(n), out(n);
    for (int j = 0; j < n; j++) {
        weighted[n - 1 - j] = blocks[n - j] * fact[n - j] % MOD * fact[j] % MOD;
        signs[j] = j % 2 == 0 ? inv[j] : MOD - inv[j];
    }
    vector<int> joined = multiply(weighted, signs);
    for (int k = 0; k < n; k++) {
        out[k] = joined[n - 1 - k] * inv[k] % MOD;  // viz: invert
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r;
    cin >> r;
    vector<int> counts(r);
    for (int& x : counts) cin >> x;
    for (int x : neighbourCounts(counts)) cout << x << ' ';
    cout << '\n';
    return 0;
}
