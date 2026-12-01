#include <bits/stdc++.h>
using namespace std;

// Wrong: finds the gcd by trying every side from min(a, b) down to 1.
// Correct, but for two big coprime numbers it tries about a billion sides for one hall.
long long gcdOf(long long a, long long b) {
    for (long long d = min(a, b); d >= 1; d--) {
        if (a % d == 0 && b % d == 0) return d;
    }
    return 1;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        long long side = gcdOf(a, b);
        cout << side << ' ' << (a / side) * (b / side) << '\n';
    }
    return 0;
}
