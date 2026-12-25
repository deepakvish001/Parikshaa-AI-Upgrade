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

// Return the probability (mod MOD) of every position 1..m after k turns.
vector<int> needleOdds(int m, int s, int k, const vector<int>& jumps) {
    int size = 2 * (m - 1);
    int share = power(2 * (int)jumps.size(), MOD - 2);
    vector<int> step(size, 0), result(size, 0);
    for (int d : jumps) {
        step[d] = (step[d] + share) % MOD;
        step[size - d] = (step[size - d] + share) % MOD;
    }
    result[0] = 1;
    auto around = [size](const vector<int>& a, const vector<int>& b) {
        vector<int> full = multiply(a, b);
        full.push_back(0);
        vector<int> out(size);
        for (int i = 0; i < size; i++) out[i] = (full[i] + full[i + size]) % MOD;
        return out;
    };
    while (k > 0) {
        if (k & 1) result = around(result, step);
        k >>= 1;  // viz: bit
        if (k) step = around(step, step);
    }
    int start = s - 1;
    vector<int> odds(m);
    for (int x = 0; x < m; x++) {
        long long value = result[(x - start + size) % size];
        if (x > 0 && x < m - 1) value += result[((-x - start) % size + size) % size];
        odds[x] = value % MOD;
    }
    return odds;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, s, k, t;
    cin >> m >> s >> k >> t;
    vector<int> jumps(t);
    for (int& x : jumps) cin >> x;
    for (int x : needleOdds(m, s, k, jumps)) cout << x << ' ';
    cout << '\n';
    return 0;
}
