#include <bits/stdc++.h>
using namespace std;

// Binary search the side x in [1, n] for every question. 2 safe forms keep every value inside
// long long, even for n = 9223372036854775807. The middle is lo + (hi - lo + 1) / 2, so lo + hi is
// never formed: for e = 1 the answer is n itself and lo climbs all the way up. And x^e <= n is
// tested as x <= n, x <= n / x or x <= n / x / x, so no product is formed. (x^e in C++ is XOR.)
string out;

long long side(long long n, int e) {
    long long lo = 1, hi = n;
    while (lo < hi) {
        long long mid = lo + (hi - lo + 1) / 2;
        bool fits = mid <= (e == 1 ? n : e == 2 ? n / mid : n / mid / mid);             // viz: probe
        if (fits) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long n;
        int e;
        cin >> n >> e;
        long long x = side(n, e);
        out += to_string(x);                                                       // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
