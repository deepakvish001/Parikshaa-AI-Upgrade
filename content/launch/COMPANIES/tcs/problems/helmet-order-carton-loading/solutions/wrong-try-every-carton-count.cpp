#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n, s, k, c, m, f;
    cin >> n >> s >> k >> c >> m >> f;
    long long best = n * s;
    for (long long x = 1; x <= m; x++) {
        long long cost = x * c + max(0LL, n - x * k) * s + f;
        best = min(best, cost);
        if (x * k >= n) break;
    }
    cout << best << '\n';
    return 0;
}
