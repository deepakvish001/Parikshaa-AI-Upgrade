#include <bits/stdc++.h>
using namespace std;

// Return the smallest number of stamps that make exactly c, or -1.
long long fewestStamps(long long a, long long b, long long c) {
    if (a < b) swap(a, b);
    long long r0 = a, r1 = b, s0 = 1, s1 = 0;
    while (r1) {
        long long q = r0 / r1;
        long long r = r0 - q * r1, s = s0 - q * s1;
        r0 = r1; r1 = r; s0 = s1; s1 = s;  // viz: euclid
    }
    if (c % r0) return -1;
    long long top = c / a;
    for (long long x = top; x >= 0 && x >= top - b / r0; x--) {
        if ((c - a * x) % b == 0) return x + (c - a * x) / b;
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long a, b, c;
        cin >> a >> b >> c;
        cout << fewestStamps(a, b, c) << '\n';
    }
    return 0;
}
