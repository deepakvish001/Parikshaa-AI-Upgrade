#include <bits/stdc++.h>
using namespace std;

vector<long long> countTrios(int m, const vector<int>& a, const vector<int>& r) {
    int size = 1 << m;
    vector<int> inside(size, 0);
    for (int x : a) inside[x]++;
    for (int b = 0; b < m; b++)
        for (int v = 0; v < size; v++)
            if (v >> b & 1) inside[v] += inside[v ^ (1 << b)];  // viz: add
    vector<long long> signedWays(size);
    for (int t = 0; t < size; t++) {
        long long c = inside[(size - 1) ^ t];
        long long ways = c * (c - 1) * (c - 2) / 6;
        signedWays[t] = __builtin_parity(t) ? -ways : ways;
    }
    for (int b = 0; b < m; b++)
        for (int v = 0; v < size; v++)
            if (v >> b & 1) signedWays[v] += signedWays[v ^ (1 << b)];
    vector<long long> out;
    for (int v : r) out.push_back(signedWays[v] % 1000000007);
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, m;
    cin >> n >> q >> m;
    vector<int> a(n), r(q);
    for (int& x : a) cin >> x;
    for (int& x : r) cin >> x;
    for (long long v : countTrios(m, a, r)) cout << v << ' ';
    cout << '\n';
    return 0;
}
