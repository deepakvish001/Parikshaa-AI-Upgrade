#include <bits/stdc++.h>
using namespace std;

const int P = 998244353;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % P)
        if (e & 1) r = r * b % P;
    return r;
}

void ntt(vector<int>& a, bool back) {
    int n = a.size();
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j |= bit;
        if (i < j) swap(a[i], a[j]);
    }
    vector<int> w(n / 2 + 1);
    for (int half = 1; half < n; half *= 2) {
        long long step = power(3, (P - 1) / (2 * half));
        if (back) step = power(step, P - 2);
        w[0] = 1;
        for (int i = 1; i < half; i++) w[i] = w[i - 1] * step % P;
        for (int s = 0; s < n; s += 2 * half)
            for (int i = 0; i < half; i++) {
                int u = a[s + i], v = (long long)a[s + half + i] * w[i] % P;
                a[s + i] = u + v >= P ? u + v - P : u + v;
                a[s + half + i] = u >= v ? u - v : u - v + P;
            }
    }
}

vector<int> multiply(vector<int> a, vector<int> b) {
    if (a.empty() || b.empty()) return {};
    int out = a.size() + b.size() - 1, n = 1;
    while (n < out) n *= 2;
    a.resize(n);
    b.resize(n);
    ntt(a, false);
    ntt(b, false);
    long long scale = power(n, P - 2);
    for (int i = 0; i < n; i++) a[i] = (long long)a[i] * b[i] % P * scale % P;
    ntt(a, true);
    a.resize(out);
    return a;
}

vector<int> seriesInverse(const vector<int>& a, int n) {
    if (n == 0) return {};
    vector<int> g(1, (int)power(a[0], P - 2));
    int m = 1;
    while (m < n) {
        m = 2 * m < n ? 2 * m : n;
        vector<int> head(a.begin(), a.begin() + (m < (int)a.size() ? m : (int)a.size()));
        vector<int> t = multiply(head, g);
        t.resize(m);
        for (int i = 0; i < m; i++) t[i] = (P - t[i]) % P;
        t[0] = (t[0] + 2) % P;
        g = multiply(g, t);
        g.resize(m);
    }
    return g;
}

// the smaller square root of x modulo P, or -1
long long squareRoot(long long x) {
    if (power(x, (P - 1) / 2) != 1) return -1;
    int m = 23;
    long long c = power(3, 119), t = power(x, 119), r = power(x, 60);
    while (t != 1) {
        int i = 0;
        for (long long u = t; u != 1; u = u * u % P) i++;
        long long b = power(c, 1LL << (m - i - 1));
        m = i;
        c = b * b % P;
        t = t * c % P;
        r = r * b % P;
    }
    return r < P - r ? r : P - r;
}

// Return the register, or an empty vector if there is none.
vector<int> recoverShelf(const vector<int>& c) {
    int n = c.size(), t = 0;
    vector<int> a(n, 0);
    while (t < n && c[t] == 0) {
        t++;  // viz: skip
    }
    if (t == n) return a;
    long long first = t % 2 == 0 ? squareRoot(c[t]) : -1;
    if (first < 0) return {};
    vector<int> b(c.begin() + t, c.end()), r(1, (int)first);
    int len = b.size(), m = 1;
    long long half = (P + 1) / 2;
    while (m < len) {
        m = 2 * m < len ? 2 * m : len;
        r.resize(m);
        vector<int> q = multiply(vector<int>(b.begin(), b.begin() + m), seriesInverse(r, m));
        for (int i = 0; i < m; i++) r[i] = (r[i] + (long long)q[i]) * half % P;  // viz: grow
    }
    for (int i = 0; i < len; i++) a[t / 2 + i] = r[i];
    return a;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> c(n);
    for (int& v : c) cin >> v;
    vector<int> a = recoverShelf(c);
    if (a.empty()) cout << -1;
    for (size_t i = 0; i < a.size(); i++) cout << (i ? " " : "") << a[i];
    cout << '\n';
    return 0;
}
