#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

long long power(long long b, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return r;
}

void transform(vector<long long>& a, bool back) {
    int n = a.size();
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) swap(a[i], a[j]);
    }
    for (int len = 2; len <= n; len <<= 1) {
        long long w = power(3, (MOD - 1) / len);
        if (back) w = power(w, MOD - 2);
        vector<long long> roots(len / 2, 1);
        for (int i = 1; i < len / 2; i++) roots[i] = roots[i - 1] * w % MOD;
        for (int i = 0; i < n; i += len) {
            for (int k = 0; k < len / 2; k++) {
                long long u = a[i + k], v = a[i + k + len / 2] * roots[k] % MOD;
                a[i + k] = (u + v) % MOD;
                a[i + k + len / 2] = (u - v + MOD) % MOD;
            }
        }
    }
    if (back) {
        long long inverse = power(n, MOD - 2);
        for (auto& x : a) x = x * inverse % MOD;
    }
}

vector<long long> times(vector<long long> a, vector<long long> b) {
    int size = a.size() + b.size() - 1;
    if (min(a.size(), b.size()) <= 40) {
        vector<long long> c(size, 0);
        for (size_t i = 0; i < a.size(); i++)
            for (size_t j = 0; j < b.size(); j++) c[i + j] = (c[i + j] + a[i] * b[j]) % MOD;
        return c;
    }
    int len = 1;
    while (len < size) len <<= 1;
    a.resize(len);
    b.resize(len);
    transform(a, false);
    transform(b, false);
    for (int i = 0; i < len; i++) a[i] = a[i] * b[i] % MOD;
    transform(a, true);
    a.resize(size);
    return a;
}

long long countPlans(int m, const vector<int>& x, const vector<int>& y, int t) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
