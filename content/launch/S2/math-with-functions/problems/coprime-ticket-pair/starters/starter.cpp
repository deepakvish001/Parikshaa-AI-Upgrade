#include <bits/stdc++.h>
using namespace std;

// Return the greatest common divisor of a and b.
// Tip: Euclid's rule, gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
long long gcdOf(long long a, long long b) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        cout << (gcdOf(a, b) == 1 ? "YES" : "NO") << '\n';
    }
    return 0;
}
