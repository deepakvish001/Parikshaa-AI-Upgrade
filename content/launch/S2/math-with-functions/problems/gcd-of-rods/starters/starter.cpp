#include <bits/stdc++.h>
using namespace std;

// Return the gcd of a and b with Euclid: gcd(a, b) = gcd(b, a % b), gcd(a, 0) = a.
long long gcdOf(long long a, long long b) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long g = 0;  // the gcd of the rods read so far
    for (int k = 0; k < n; k++) {
        long long length;
        cin >> length;
        // TODO: update g with this rod, using gcdOf
    }
    cout << g << '\n';
    return 0;
}
