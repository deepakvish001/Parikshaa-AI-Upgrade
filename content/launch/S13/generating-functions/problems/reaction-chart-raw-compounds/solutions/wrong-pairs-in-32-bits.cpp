#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;
long long power(long long b, long long e) {
    long long r = 1;
    for (b %= MOD; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

void ntt(vector<long long>& a, bool back) {
    int n = a.size();
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) swap(a[i], a[j]);
    }
    vector<long long> root(max(1, n / 2));
    for (int len = 2; len <= n; len <<= 1) {
        int half = len / 2;
        long long w = power(3, (MOD - 1) / len);
        if (back) w = power(w, MOD - 2);
        root[0] = 1;
        for (int i = 1; i < half; i++) root[i] = root[i - 1] * w % MOD;
        for (int s = 0; s < n; s += len)
            for (int i = 0; i < half; i++) {
                long long u = a[s + i], v = a[s + i + half] * root[i] % MOD;
                a[s + i] = u + v >= MOD ? u + v - MOD : u + v;
                a[s + i + half] = u - v < 0 ? u - v + MOD : u - v;
            }
    }
    if (back) {
        long long f = power(n, MOD - 2);
        for (auto& x : a) x = x * f % MOD;
    }
}

vector<long long> multiply(vector<long long> a, vector<long long> b, int keep) {
    int n = 1, need = a.size() + b.size() - 1;
    while (n < need) n <<= 1;
    a.resize(n);
    b.resize(n);
    ntt(a, false);
    ntt(b, false);
    for (int i = 0; i < n; i++) a[i] = a[i] * b[i] % MOD;
    ntt(a, true);
    a.resize(keep);
    return a;
}

// 1 / a(x), the first n terms; the known part doubles each time.
vector<long long> inverse(vector<long long> a, int n) {
    a.resize(n);
    vector<long long> out(1, power(a[0], MOD - 2));
    while ((int)out.size() < n) {
        int have = out.size(), keep = min(2 * have, n);
        vector<long long> fix = multiply(vector<long long>(a.begin(), a.begin() + keep), out, keep);
        fix.erase(fix.begin(), fix.begin() + have);
        for (auto& x : fix) x = (MOD - x) % MOD;
        for (long long x : multiply(out, fix, keep - have)) out.push_back(x);
    }
    return out;
}

// Return the numbers of charts with 1, 2, ..., n raw compounds.
vector<long long> countCharts(int n, long long c) {
    long long q = c + 1;
    vector<long long> fact(n + 1, 1), back(n + 1, 1), weight(n + 1, 1), sign(n + 1), start(n + 1);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    back[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) back[i - 1] = back[i] * i % MOD;
    long long under = power(q, MOD - 2), step = 1;
    for (int i = 0; i < n; i++) {  // weight[i] is 1 / q^(i(i-1)/2)
        weight[i + 1] = weight[i] * step % MOD;
        step = step * under % MOD;
    }
    for (int i = 0; i <= n; i++) {
        sign[i] = i % 2 == 0 ? back[i] : MOD - back[i];
        start[i] = sign[i] * weight[i] % MOD;
    }
    vector<long long> charts = inverse(start, n + 1);
    long long pairs = (int)((unsigned)n * (unsigned)(n - 1)) / 2;
    if (pairs < 0) pairs += MOD - 1;
    long long scale = fact[n] * power(q, pairs) % MOD;
    // chosen[i] / i!: pairs of a chart and i chosen compounds that are all raw
    vector<long long> chosen(n + 1);
    for (int i = 0; i <= n; i++) {
        chosen[i] = scale * weight[i] % MOD * charts[n - i] % MOD;  // viz: choose
    }
    reverse(chosen.begin(), chosen.end());
    vector<long long> exact = multiply(chosen, sign, n + 1), answer(n);
    for (int r = 1; r <= n; r++) answer[r - 1] = exact[n - r] * back[r] % MOD;
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long c;
    cin >> n >> c;
    vector<long long> answer = countCharts(n, c);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
