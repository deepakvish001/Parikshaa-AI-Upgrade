#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;
long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// beads[j] beads are in jar j. Return the expectation modulo MOD.
long long expectedMoves(const vector<int>& width, const vector<int>& beads) {
    long long m = width.size(), n = 0, total = 0;
    for (int w : width) total += w;
    for (int b : beads) n += b;
    vector<long long> inverse(n + 1);
    for (int x = 1; x <= n; x++) inverse[x] = power(x, MOD - 2);
    vector<long long> full(m, 0), left(m, 0);  // time to all n beads, from empty and from now
    for (int j = 0; j < m; j++) {
        long long w = width[j], up = power(w, MOD - 2), step = 0;
        for (int a = 0; a < n; a++) {
            // step = time from a beads to a + 1 beads
            step = (n * total + a * (total - w) % MOD * step) % MOD * inverse[n - a] % MOD * up % MOD;
            full[j] = (full[j] + step) % MOD;
            if (a >= beads[j]) left[j] = (left[j] + step) % MOD;  // viz: bead
        }
    }
    // shares proportional to 1 / full: at the end each empty jar counts the same
    vector<long long> fullUsed, leftUsed;
    for (int j = 0; j < m; j++)
        if (beads[j] > 0) {
            fullUsed.push_back(full[j]);
            leftUsed.push_back(left[j]);
        }
    full = fullUsed;
    left = leftUsed;
    m = full.size();
    long long shares = 0, value = MOD + 1 - m;
    for (int j = 0; j < m; j++) {
        long long share = power(full[j], MOD - 2);
        shares = (shares + share) % MOD;
        value = (value + left[j] * share) % MOD;
    }
    return value * power(shares, MOD - 2) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n;
    cin >> m >> n;
    vector<int> width(m), beads(m);
    for (int& x : width) cin >> x;
    for (int& x : beads) cin >> x;
    cout << expectedMoves(width, beads) << '\n';
    return 0;
}
