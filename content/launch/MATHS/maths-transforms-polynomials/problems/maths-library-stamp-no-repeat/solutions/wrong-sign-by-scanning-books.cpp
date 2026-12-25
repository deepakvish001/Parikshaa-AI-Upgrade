#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

void transform(vector<long long>& a) {
    for (size_t h = 1; h < a.size(); h *= 2)
        for (size_t i = 0; i < a.size(); i += 2 * h)
            for (size_t j = i; j < i + h; j++) {
                long long u = a[j], v = a[j + h];
                a[j] = (u + v) % MOD;
                a[j + h] = (u - v + MOD) % MOD;
            }
}

// Return the 2^m counts modulo 998244353.
vector<long long> stampCounts(int m, int k, const vector<int>& code) {
    long long n = code.size();
    int size = 1 << m;
    vector<long long> f(size, 0), res(size, 0);
    for (int s = 0; s < size; s++) {
        long long total = 0;
        for (int c : code) total += __builtin_parity(s & c) ? -1 : 1;
        f[s] = (total + MOD) % MOD;
    }
    for (int s = 0; s < size; s++) {
        long long sign = f[s], a = 0, b = 1, q = n - 1;
        for (int i = 29; i >= 0; i--) {
            long long na = a * ((2 * b - sign * a % MOD + MOD) % MOD) % MOD;
            long long nb = (b * b - q * (a * a % MOD) % MOD + MOD) % MOD;
            a = na;
            b = nb;
            if ((k - 1) >> i & 1) {
                long long c = (sign * b - q * a % MOD + MOD) % MOD;
                a = b;
                b = c;
            }
        }
        res[s] = (sign * b - n * a % MOD + MOD) % MOD;  // viz: index
    }
    transform(res);
    long long share = 1, base = size, e = MOD - 2;
    for (; e; e >>= 1, base = base * base % MOD)
        if (e & 1) share = share * base % MOD;
    for (long long& v : res) v = v * share % MOD;
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n, k;
    cin >> m >> n >> k;
    vector<int> code(n);
    for (int& c : code) cin >> c;
    vector<long long> res = stampCounts(m, k, code);
    for (size_t i = 0; i < res.size(); i++) cout << (i ? " " : "") << res[i];
    cout << '\n';
    return 0;
}
