#include <bits/stdc++.h>
using namespace std;

// The printed value is x / 10^d. Return {p, q}.
pair<long long, long long> smallestGear(long long x, int d) {
    long long den = 2;
    for (int i = 0; i < d; i++) den *= 10;
    long long a = 2 * x - 1, b = den, c = 2 * x + 1, e = den;
    bool lowClosed = true;
    vector<long long> wholes;
    long long first;
    while (true) {
        // an upper end with denominator 0 means "no upper end"
        first = lowClosed ? (a + b - 1) / b : a / b + 1;
        bool inside = e == 0 || (lowClosed ? (__int128)first * e < c : (__int128)first * e <= c);  // viz: fit
        if (inside) break;
        long long whole = first - 1;
        wholes.push_back(whole);  // viz: flip
        long long na = e, nb = c - whole * e, nc = b, ne = a - whole * b;
        a = na, b = nb, c = nc, e = ne;
        lowClosed = !lowClosed;
    }
    long long p = first, q = 1;
    for (int i = (int)wholes.size() - 1; i >= 0; i--) {
        long long np = wholes[i] * p + q;
        q = p;
        p = np;
    }
    return {p, q};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long x;
        int d;
        cin >> x >> d;
        auto [p, q] = smallestGear(x, d);
        cout << p << ' ' << q << '\n';
    }
    return 0;
}
