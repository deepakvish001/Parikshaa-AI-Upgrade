#include <bits/stdc++.h>
using namespace std;

// Return the greatest common divisor of a and b (Euclid).
long long gcdOf(long long a, long long b) {
    // TODO: your code here
    return 1;
}

// Return the least common multiple of a and b.
// Tip: divide first, then multiply: a / gcdOf(a, b) * b.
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
        cout << lcmOf(a, b) << '\n';
    }
    return 0;
}
