#include <bits/stdc++.h>
using namespace std;

// Wrong: tries every divisor from min(p, q) down to 1. When p = 0 the first d is 0,
// and p % 0 crashes the program. (For big coprime values it is also far too slow.)
long long commonDivisor(long long p, long long q) {
    long long d = min(p, q);
    while (p % d != 0 || q % d != 0) d--;
    return d;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long p, q;
        cin >> p >> q;
        long long g = commonDivisor(p, q);
        cout << p / g << "/" << q / g << '\n';
    }
    return 0;
}
