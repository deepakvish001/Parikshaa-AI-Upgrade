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

void solveDays(int low, int high, int f0, const vector<int>& g, const vector<int>& e, vector<int>& f, vector<int>& part) {
    if (high - low <= 48) {
        for (int i = low; i < high; i++) {
            if (i == 0) {
                f[0] = f0;
                continue;
            }
            long long r = part[i];
            for (int j = low; j < i; j++) r = (r + (long long)f[j] * g[i - j]) % P;
            f[i] = r % 2 == 0 ? (int)((r + e[i]) % P) : (int)(r * e[i] % P);  // viz: day
        }
        return;
    }
    int mid = (low + high) / 2;
    solveDays(low, mid, f0, g, e, f, part);
    vector<int> share = multiply(vector<int>(f.begin() + low, f.begin() + mid),
                                 vector<int>(g.begin() + 1, g.begin() + (high - low)));
    for (int i = mid; i < high; i++) part[i] = (part[i] + share[i - low - 1]) % P;
    solveDays(mid, high, f0, g, e, f, part);
}

// g and e have n+1 places; place 0 is unused.
vector<int> wardCounts(int f0, const vector<int>& g, const vector<int>& e) {
    int size = g.size();
    vector<int> f(size, 0), part(size, 0);
    solveDays(0, size, f0, g, e, f, part);
    return f;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, f0;
    cin >> n >> f0;
    vector<int> g(n + 1, 0), e(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> g[i];
    for (int i = 1; i <= n; i++) cin >> e[i];
    vector<int> f = wardCounts(f0, g, e);
    for (int i = 0; i <= n; i++) cout << (i ? " " : "") << f[i];
    cout << '\n';
    return 0;
}
