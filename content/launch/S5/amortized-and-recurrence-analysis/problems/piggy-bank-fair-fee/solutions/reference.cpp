#include <bits/stdc++.h>
using namespace std;

long long gcdOf(long long x, long long y) {
    while (y != 0) {
        long long r = x % y;
        x = y;
        y = r;
    }
    return x;
}

// Smallest fee P with P * i >= S(i) for every i <= n, as a reduced fraction {num, den}.
// Between growths S(i) / i only falls, and at the growth pushes it only rises, so the answer is
// S(i) / i at the LAST growth push (or 1 if none). copies < 2 * 10^18 and spent < 3 * 10^18 fit.
pair<long long, long long> fairFee(long long n, long long c, long long f) {
    long long num = 1, den = 1;
    long long cap = c;
    long long copies = 0;
    while (cap <= n - 1) {
        // push number cap + 1 finds the array full: it copies cap tokens, then writes its own
        copies += cap;
        long long i = cap + 1;
        long long spent = i + copies;
        num = spent;
        den = i;  // viz: grow
        if (cap > (n - 1) / f) break;  // cap * f would pass n - 1 (and might overflow)
        cap *= f;
    }
    long long g = gcdOf(num, den);
    num /= g;
    den /= g;
    return {num, den};  // viz: fee
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n, c, f;
        cin >> n >> c >> f;
        pair<long long, long long> r = fairFee(n, c, f);
        out += to_string(r.first) + "/" + to_string(r.second) + "\n";
    }
    cout << out;
    return 0;
}
