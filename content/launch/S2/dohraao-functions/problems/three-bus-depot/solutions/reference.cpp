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

// Divide first, then multiply. The answer can reach about 10^18, so everything is long long.
long long lcmOf(long long a, long long b) {
    return a / gcdOf(a, b) * b;
}

// One test case: three gaps in, one time out.
void solve() {
    long long a, b, c;
    cin >> a >> b >> c;
    long long ab = lcmOf(a, b);       // viz: ab
    long long answer = lcmOf(ab, c);  // viz: abc
    cout << answer << '\n';           // viz: print
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        solve();
    }
    return 0;
}
