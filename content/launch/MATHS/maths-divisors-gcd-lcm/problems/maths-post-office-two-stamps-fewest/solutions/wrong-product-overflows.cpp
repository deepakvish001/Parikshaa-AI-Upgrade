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
    long long step = b / r0;
    long long x = (long long)((unsigned long long)(c / r0) * (unsigned long long)((s0 % step + step) % step)) % step;
    long long most = c / a;
    if (x > most) return -1;
    x += (most - x) / step * step;
    return x + (c - a * x) / b;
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
