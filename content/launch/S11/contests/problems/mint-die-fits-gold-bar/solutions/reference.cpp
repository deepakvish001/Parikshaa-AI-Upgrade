#include <bits/stdc++.h>
using namespace std;

static const unsigned P = 998244353;

static unsigned long long power(unsigned long long x, unsigned e) {
    unsigned long long r = 1;
    for (; e; e >>= 1, x = x * x % P)
        if (e & 1) r = r * x % P;
    return r;
}

static void transform(vector<unsigned>& a, const vector<unsigned>& roots) {
    int size = a.size();
    for (int i = 1, j = 0; i < size; i++) {
        int bit = size >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j |= bit;
        if (i < j) swap(a[i], a[j]);
    }
    for (int half = 1; half < size; half *= 2)
        for (int i = 0; i < size; i += 2 * half)
            for (int k = 0; k < half; k++) {
                unsigned u = a[i + k], v = (unsigned long long)a[i + half + k] * roots[half + k] % P;
                a[i + k] = u + v < P ? u + v : u + v - P;
                a[i + half + k] = u >= v ? u - v : u + P - v;
            }
}

static vector<unsigned> product(const vector<unsigned>& x, const vector<unsigned>& y, const vector<unsigned>& roots) {
    int size = x.size();
    vector<unsigned> r(size);
    for (int i = 0; i < size; i++) r[i] = (unsigned long long)x[i] * y[i] % P;
    transform(r, roots);
    reverse(r.begin() + 1, r.end());
    unsigned long long inv = power(size, P - 2);
    for (unsigned& v : r) v = v * inv % P;
    return r;
}

// Return the positions (from 1, increasing) where the die fits on the bar.
vector<int> fitPositions(const vector<int>& bar, const vector<int>& die) {
    int n = bar.size(), m = die.size(), size = 1;
    while (size < n + m) size *= 2;
    vector<unsigned> roots(size, 1);
    for (int half = 1; half < size; half *= 2) {
        unsigned long long step = power(3, (P - 1) / (2 * half)), w = 1;
        for (int k = 0; k < half; k++, w = w * step % P) roots[half + k] = w;
    }
    vector<unsigned> t[3], p[3];
    for (int e = 0; e < 3; e++) t[e].assign(size, 0), p[e].assign(size, 0);
    for (int i = 0; i < n; i++)
        if (bar[i]) t[0][i] = 1, t[1][i] = bar[i], t[2][i] = bar[i] * bar[i];
    for (int i = 0; i < m; i++) {
        int v = die[m - 1 - i];
        if (v) p[0][i] = 1, p[1][i] = v, p[2][i] = v * v;
    }
    for (int e = 0; e < 3; e++) transform(t[e], roots), transform(p[e], roots);
    auto count = product(t[0], p[0], roots);
    auto a = product(t[1], p[0], roots), b = product(t[0], p[1], roots);
    auto c = product(t[2], p[0], roots), d = product(t[1], p[1], roots), e = product(t[0], p[2], roots);
    vector<int> found;
    for (int i = 0; i + m <= n; i++) {
        int at = i + m - 1;
        long long k = count[at], total = (long long)a[at] - b[at];
        long long squares = (long long)c[at] - 2LL * d[at] + e[at];
        if (k * squares == total * total) found.push_back(i + 1);  // viz: take
    }
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> bar(n), die(m);
    for (int& x : bar) cin >> x;
    for (int& x : die) cin >> x;
    vector<int> found = fitPositions(bar, die);
    cout << found.size() << '\n';
    for (size_t i = 0; i < found.size(); i++) cout << found[i] << (i + 1 < found.size() ? ' ' : '\n');
    return 0;
}
