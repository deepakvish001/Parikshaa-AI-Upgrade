#include <bits/stdc++.h>
using namespace std;

// Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
long long gcdOf(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        long long g = gcdOf(a, b);  // viz: gcd
        // Divide BOTH sides by the same g, so the ratio stays the same.
        long long p = a / g;
        long long q = b / g;
        out += to_string(p) + ":" + to_string(q) + "\n";  // viz: print
    }
    cout << out;
    return 0;
}
