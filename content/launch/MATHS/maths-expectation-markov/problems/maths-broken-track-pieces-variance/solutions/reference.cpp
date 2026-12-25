#include <bits/stdc++.h>
using namespace std;

// p[i] is a percent, parent[i] the parent of station i (i = 2..n). Return the variance mod 998244353.
long long pieceVariance(int n, const vector<int>& p, const vector<int>& parent) {
    const long long M = 998244353;
    long long inv = 1, base = 100, e = M - 2;
    while (e) {
        if (e & 1) inv = inv * base % M;
        base = base * base % M;
        e >>= 1;
    }
    vector<long long> q(n + 1), near(n + 1, 0), square(n + 1, 0);
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        q[i] = p[i] * inv % M;
        total = (total + q[i] * ((1 - q[i] + M) % M)) % M;
    }
    for (int v = 2; v <= n; v++) {
        int u = parent[v];
        long long both = q[u] * q[v] % M;
        long long own = both * ((1 - both + M) % M) % M;
        long long cross = 2 * both % M * ((2 - q[u] - q[v] + 2 * M) % M) % M;
        total = (total + own - cross + M) % M;  // viz: track
        near[u] = (near[u] + q[v]) % M;
        near[v] = (near[v] + q[u]) % M;
        square[u] = (square[u] + q[v] * q[v]) % M;
        square[v] = (square[v] + q[u] * q[u]) % M;
    }
    for (int i = 1; i <= n; i++) {
        long long w = q[i] * ((1 - q[i] + M) % M) % M;
        total = (total + w * ((near[i] * near[i] - square[i] + M) % M)) % M;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> p[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    cout << pieceVariance(n, p, parent) << '\n';
    return 0;
}
