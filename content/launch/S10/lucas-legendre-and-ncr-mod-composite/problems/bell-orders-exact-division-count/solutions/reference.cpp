#include <bits/stdc++.h>
using namespace std;

long long upto(long long n, long long p) {
    long long total = 0;
    for (long long q = p; q <= n; q *= p) {
        long long full = n / q, rest = n % q;
        total += q * (full * (full - 1) / 2) + full * (rest + 1);  // viz: block
    }
    return total;
}

long long splitCount(long long a, long long b, long long p) {
    return upto(b, p) - upto(a - 1, p);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long a, b, p;
        cin >> a >> b >> p;
        cout << splitCount(a, b, p) << '\n';
    }
    return 0;
}
