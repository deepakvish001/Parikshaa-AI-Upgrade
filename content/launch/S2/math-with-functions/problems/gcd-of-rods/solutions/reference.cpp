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
    int n;
    cin >> n;
    // g is the gcd of the rods read so far. gcdOf(0, x) = x, so 0 is a safe start.
    long long g = 0;
    for (int k = 0; k < n; k++) {
        long long length;
        cin >> length;
        g = gcdOf(g, length);  // viz: step
    }
    long long answer = g;
    cout << answer << '\n';  // viz: print
    return 0;
}
