#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    // popcount(x ^ y) has the parity of popcount(x) + popcount(y), so only the parity bit of
    // each code matters. p[i] = parity of a[0] ^ ... ^ a[i - 1]; p[0] = 0 is the empty prefix.
    // The stretch x..y is even exactly when p[x] == p[y + 1].
    // cz[i] = how many of p[0..i - 1] are 0.
    vector<int> p(n + 1, 0);
    vector<long long> cz(n + 2, 0);
    cz[1] = 1;   // p[0] = 0
    for (int i = 0; i < n; i++) {
        int bit = __builtin_popcountll(a[i]) & 1;
        p[i + 1] = p[i] ^ bit;
        cz[i + 2] = cz[i + 1] + (1 - p[i + 1]);   // viz: prefix
    }
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        // The stretches inside l..r are the pairs of prefixes among p[l..r + 1].
        long long m = r - l + 2;
        long long z = cz[r + 2] - cz[l];
        long long o = m - z;
        long long even = z * (z - 1) / 2 + o * (o - 1) / 2;
        long long odd = z * o;
        out += to_string(even) + " " + to_string(odd);   // viz: query
        out += '\n';
    }
    cout << out;
    return 0;
}
