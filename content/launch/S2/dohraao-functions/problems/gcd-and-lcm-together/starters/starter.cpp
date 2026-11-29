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

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        cout << gcdOf(a, b) << " " << lcmOf(a, b) << '\n';
    }
    return 0;
}
