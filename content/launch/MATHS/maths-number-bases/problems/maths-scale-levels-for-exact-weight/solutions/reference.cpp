#include <bits/stdc++.h>
using namespace std;

long long common(long long x, long long y) {
    while (y) {
        long long r = x % y;
        x = y;
        y = r;
    }
    return x;
}

// Smallest n with p/q = m / b^n for a whole m, or -1.
int levelsNeeded(long long p, long long q, long long b) {
    q /= common(q, p);
    int levels = 0;
    long long g = common(q, b);
    while (g > 1) {
        q /= g;  // viz: cut
        levels++;
        g = common(q, b);
    }
    return q == 1 ? levels : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long p, q, b;
        cin >> p >> q >> b;
        cout << levelsNeeded(p, q, b) << '\n';
    }
    return 0;
}
