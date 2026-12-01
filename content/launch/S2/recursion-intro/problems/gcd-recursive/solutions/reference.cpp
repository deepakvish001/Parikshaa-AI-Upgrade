#include <bits/stdc++.h>
using namespace std;

// Named gcdOf, not gcd, so that C++ never picks std::gcd by mistake.
long long gcdOf(long long a, long long b) {
    // Base case: gcd(a, 0) = a.
    if (b == 0) {
        return a;  // viz: base
    }
    // Euclid's rule: gcd(a, b) = gcd(b, a % b). The second number gets smaller.
    long long r = a % b;  // viz: step
    return gcdOf(b, r);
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
        long long answer = gcdOf(a, b);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
