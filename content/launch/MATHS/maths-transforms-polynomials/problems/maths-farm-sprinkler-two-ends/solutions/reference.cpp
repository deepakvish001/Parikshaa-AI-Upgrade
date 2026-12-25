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

// Return the values left in beds L .. L+m-2.
vector<int> leftOver(const vector<int>& f, const vector<int>& g, int L) {
    int n = f.size(), m = g.size(), rest = n - m + 1 - L;
    vector<int> front = multiply(vector<int>(f.begin(), f.begin() + L), seriesInverse(g, L));
    front.resize(L);
    vector<int> backF(f.rbegin(), f.rbegin() + rest), backG(g.rbegin(), g.rend());
    vector<int> back = multiply(backF, seriesInverse(backG, rest));
    back.resize(rest);
    reverse(back.begin(), back.end());
    vector<int> water = f, one = multiply(front, g), two = multiply(back, g);
    for (int i = 0; i < (int)one.size(); i++) {
        water[i] = (water[i] - one[i] + P) % P;  // viz: front
    }
    for (int i = 0; i < (int)two.size(); i++) {
        water[L + i] = (water[L + i] - two[i] + P) % P;  // viz: back
    }
    return vector<int>(water.begin() + L, water.begin() + L + m - 1);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, L;
    cin >> n >> m >> L;
    vector<int> f(n), g(m);
    for (int& v : f) cin >> v;
    for (int& v : g) cin >> v;
    vector<int> out = leftOver(f, g, L);
    for (size_t i = 0; i < out.size(); i++) cout << (i ? " " : "") << out[i];
    cout << '\n';
    return 0;
}
