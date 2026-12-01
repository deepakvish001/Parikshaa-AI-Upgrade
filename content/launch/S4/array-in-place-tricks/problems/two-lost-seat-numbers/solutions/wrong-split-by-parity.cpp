#include <bits/stdc++.h>
using namespace std;

// Bug: always splits the seats into odd and even, instead of using a bit that is 1 in x ^ y.
// When both lost seats are odd (or both even) they land in the same group: that group's XOR is
// x ^ y and the other group's XOR is 0, so it prints 0 and x ^ y.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> b(n - 2);
    for (int i = 0; i < n - 2; i++) cin >> b[i];
    int both = 0;
    for (int k = 1; k <= n; k++) both ^= k;
    for (int v : b) both ^= v;
    int g = 0;
    for (int k = 1; k <= n; k++)
        if (k & 1) g ^= k;
    for (int v : b)
        if (v & 1) g ^= v;
    int p = g, q = both ^ g;
    if (p > q) swap(p, q);
    cout << p << ' ' << q << '\n';
    return 0;
}
