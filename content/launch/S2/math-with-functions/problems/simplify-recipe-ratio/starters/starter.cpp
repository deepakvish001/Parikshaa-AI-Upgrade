#include <bits/stdc++.h>
using namespace std;

// Return the gcd of a and b with Euclid: gcd(a, b) = gcd(b, a % b), gcd(a, 0) = a.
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
        // TODO: use gcdOf to bring a:b to lowest terms
        long long p = a;
        long long q = b;
        cout << p << ":" << q << '\n';
    }
    return 0;
}
