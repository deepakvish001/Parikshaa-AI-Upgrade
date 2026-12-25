#include <bits/stdc++.h>
using namespace std;

long long cubes(long long x) {
    long long half = x * (x + 1) / 2;
    return half * half;
}

// Return the sum of k*k*k for l <= k <= r where k is not a multiple of d.
long long openSweets(long long l, long long r, long long d) {
    long long big = (int)((unsigned)d * (unsigned)d * (unsigned)d);
    long long high = cubes(r) - big * cubes(r / d);
    long long low = cubes(l - 1) - d * d * d * cubes((l - 1) / d);
    long long total = high - low;  // viz: ask
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long l, r, d;
        cin >> l >> r >> d;
        cout << openSweets(l, r, d) << '\n';
    }
    return 0;
}
