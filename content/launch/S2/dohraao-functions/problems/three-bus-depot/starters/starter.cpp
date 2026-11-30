#include <bits/stdc++.h>
using namespace std;

// Return the gcd of a and b with Euclid's rule.
long long gcdOf(long long a, long long b) {
    // TODO: your code here
    return 1;
}

// Return the lcm of a and b. Tip: divide by the gcd first, then multiply.
long long lcmOf(long long a, long long b) {
    // TODO: your code here
    return 0;
}

// One test case: read three gaps, print the first time all three buses leave together.
void solve() {
    long long a, b, c;
    cin >> a >> b >> c;
    cout << lcmOf(lcmOf(a, b), c) << '\n';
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
