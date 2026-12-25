#include <bits/stdc++.h>
using namespace std;

// Return the number of yellow tiles the ribbon crosses on an n by m floor.
long long yellowTiles(long long n, long long m) {
    long long x = n, y = m;
    while (y) {
        long long r = x % y;
        x = y; y = r;  // viz: gcd
    }
    long long total = n / x + m / x;
    if ((n + m) % 2 == 0) return x * total / 2;
    return x * (total - 1) / 2;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n, m;
        cin >> n >> m;
        cout << yellowTiles(n, m) << '\n';
    }
    return 0;
}
