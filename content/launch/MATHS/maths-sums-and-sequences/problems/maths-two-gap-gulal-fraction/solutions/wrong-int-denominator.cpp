#include <bits/stdc++.h>
using namespace std;

long long common(long long x, long long y) {
    while (y) {
        long long rest = x % y;
        x = y;
        y = rest;
    }
    return x;
}

// Return {p, q}: the sum of 2 / (k (k + 2)) for a <= k <= b in lowest terms.
pair<long long, long long> gulal(long long a, long long b) {
    long long front = a * (a + 1);
    long long back = (b + 1) * (b + 2);
    long long p = (2 * a + 1) * back - (2 * b + 3) * front;
    long long q = (int)((unsigned)front * (unsigned)back);
    long long g = common(p, q);  // viz: reduce
    return {p / g, q / g};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        auto [p, q] = gulal(a, b);
        cout << p << ' ' << q << '\n';
    }
    return 0;
}
