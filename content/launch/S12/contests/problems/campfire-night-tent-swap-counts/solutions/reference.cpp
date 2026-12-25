#include <bits/stdc++.h>
using namespace std;

const long long P = 998244353;

static long long power(long long a, long long e) {
    long long r = 1;
    while (e) {
        if (e & 1) r = r * a % P;
        a = a * a % P;
        e >>= 1;
    }
    return r;
}

static void transform(vector<long long>& a, bool back) {
    int n = a.size();
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j |= bit;
        if (i < j) swap(a[i], a[j]);
    }
    for (int len = 2; len <= n; len <<= 1) {
        long long step = power(3, (P - 1) / len);
        if (back) step = power(step, P - 2);
        vector<long long> w(len / 2, 1);
        for (int k = 1; k < len / 2; k++) w[k] = w[k - 1] * step % P;
        for (int i = 0; i < n; i += len)
            for (int k = 0; k < len / 2; k++) {
                long long u = a[i + k], v = a[i + k + len / 2] * w[k] % P;
                a[i + k] = (u + v) % P;
                a[i + k + len / 2] = (u - v + P) % P;
            }
    }
    if (back) {
        long long inv = power(n, P - 2);
        for (auto& x : a) x = x * inv % P;
    }
}

static vector<long long> multiply(vector<long long> a, vector<long long> b) {
    int size = a.size() + b.size() - 1, n = 1;
    while (n < size) n <<= 1;
    a.resize(n);
    b.resize(n);
    transform(a, false);
    transform(b, false);
    for (int i = 0; i < n; i++) a[i] = a[i] * b[i] % P;
    transform(a, true);
    a.resize(size);
    return a;
}

vector<long long> tentCounts(int n, int d) {
    vector<long long> fact(2 * n + 1, 1), inv(2 * n + 1, 1);
    for (int i = 1; i <= 2 * n; i++) fact[i] = fact[i - 1] * i % P;
    inv[2 * n] = power(fact[2 * n], P - 2);
    for (int i = 2 * n; i > 0; i--) inv[i - 1] = inv[i] * i % P;
    int g = __gcd(n, d), length = n / g, lines = 2 * length;
    vector<long long> base(length + 1), picks{1};
    for (int k = 0; k <= length; k++) base[k] = lines * fact[lines - k - 1] % P * inv[k] % P * inv[lines - 2 * k] % P;
    for (int e = g; e;) {
        if (e & 1) picks = multiply(picks, base);
        e >>= 1;
        if (e) base = multiply(base, base);
    }
    vector<long long> top(n + 1), signs(n + 1), answer(n + 1);
    for (int k = 0; k <= n; k++) top[n - k] = picks[k] * fact[n - k] % P * fact[k] % P;
    for (int j = 0; j <= n; j++) signs[j] = j % 2 == 0 ? inv[j] : (P - inv[j]) % P;
    vector<long long> mixed = multiply(top, signs);
    for (int m = 0; m <= n; m++) answer[m] = mixed[n - m] * inv[m] % P;  // viz: count
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<long long> answer = tentCounts(n, d);
    for (int m = 0; m <= n; m++) cout << answer[m] << (m < n ? ' ' : '\n');
    return 0;
}
