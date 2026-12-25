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

// The counts v(r, 1..C) of a grid with r rows, where C = top.size().
vector<int> farRow(int r, int p, int q, const vector<int>& top, const vector<int>& left) {
    int c = top.size(), size = r + c;
    vector<long long> fact(size, 1), inv(size, 1);
    for (int i = 1; i < size; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[size - 1] = power(fact[size - 1], MOD - 2);
    for (int i = size - 1; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    long long down = power(q, r) * inv[r - 1] % MOD, step = 1;
    vector<int> share(c), values(r), facts(fact.begin(), fact.end() - 1);
    for (int d = 0; d < c; d++, step = step * p % MOD) share[d] = fact[r - 1 + d] * inv[d] % MOD * down % MOD * step % MOD;
    vector<int> fromTop = multiply(top, share);
    step = 1;
    for (int e = 0; e < r; e++, step = step * q % MOD) values[r - 1 - e] = (long long)left[r - 1 - e] * step * inv[e] % MOD;
    vector<int> joined = multiply(values, facts), row(c);
    step = p;
    for (int j = 0; j < c; j++, step = step * p % MOD)
        row[j] = (fromTop[j] + joined[r - 1 + j] * inv[j] % MOD * step) % MOD;  // viz: cell
    return row;
}

// Return the last row and the last column.
pair<vector<int>, vector<int>> relayEdges(int p, int q, const vector<int>& top, const vector<int>& left) {
    return {farRow(left.size(), p, q, top, left), farRow(top.size(), q, p, left, top)};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c, p, q;
    cin >> r >> c >> p >> q;
    vector<int> top(c), left(r);
    for (int& x : top) cin >> x;
    for (int& x : left) cin >> x;
    auto edges = relayEdges(p, q, top, left);
    for (int x : edges.first) cout << x << ' ';
    cout << '\n';
    for (int x : edges.second) cout << x << ' ';
    cout << '\n';
    return 0;
}
