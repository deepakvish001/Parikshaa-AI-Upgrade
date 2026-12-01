#include <bits/stdc++.h>
using namespace std;

// Return the greatest common divisor of a and b.
// Tip: Euclid's rule, gcd(a, b) = gcd(b, a % b) and gcd(a, 0) = a.
long long gcdOf(long long a, long long b) {
    // TODO: your code here
    return 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        long long side = gcdOf(a, b);
        long long count = (a / side) * (b / side);
        cout << side << ' ' << count << '\n';
    }
    return 0;
}
