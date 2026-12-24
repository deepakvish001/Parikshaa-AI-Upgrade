#include <bits/stdc++.h>
using namespace std;

// Return (a + a*r + ... + a*r^(n-1)) % m.
long long counterShows(long long a, long long r, long long n, long long m) {
    int total = 0, power = 1 % (int)m;
    for (int at = 62; at >= 0; at--) {
        if ((n >> at) == 0) continue;
        total = (int)((unsigned)total * (unsigned)(1 + power)) % (int)m;
        power = (int)((unsigned)power * (unsigned)power) % (int)m;  // viz: bit
        if ((n >> at) & 1) {
            total = (total * r + 1) % m;
            power = power * r % m;
        }
    }
    return a % m * total % m;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long a, r, n, m;
        cin >> a >> r >> n >> m;
        cout << counterShows(a, r, n, m) << '\n';
    }
    return 0;
}
