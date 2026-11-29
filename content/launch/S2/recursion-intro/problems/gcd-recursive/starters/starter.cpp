#include <bits/stdc++.h>
using namespace std;

// Return gcd(a, b) with Euclid's rule, using recursion (no loop).
// Base case: gcd(a, 0) = a. Recursive case: gcd(a, b) = gcd(b, a % b).
// Named gcdOf, not gcd, so that C++ never picks std::gcd by mistake.
long long gcdOf(long long a, long long b) {
    // TODO: your code here
    return 0;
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
        out += to_string(gcdOf(a, b));
        out += '\n';
    }
    cout << out;
    return 0;
}
