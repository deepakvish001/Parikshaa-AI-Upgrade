#include <bits/stdc++.h>
using namespace std;

// Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
long long gcdOf(long long a, long long b) {
    if (b == 0) return a;
    return gcdOf(b, a % b);
}

int main() {
    long long a, b;
    while (cin >> a >> b)
        cout << "gcd(" << a << ", " << b << ") = " << gcdOf(a, b) << '\n';
    return 0;
}
