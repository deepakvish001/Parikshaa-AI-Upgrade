#include <bits/stdc++.h>
using namespace std;

long long cheapestPens(long long n, long long a, long long m, long long b, long long s) {
    long long best = n * a;
    for (long long packs : {n / m, (n + m - 1) / m}) {
        packs = std::min(packs, s);
        long long cost = (int)(packs * b) + std::max(0LL, n - packs * m) * a;  // viz: try
        best = std::min(best, cost);
    }
    return best;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n, a, m, b, s;
        cin >> n >> a >> m >> b >> s;
        cout << cheapestPens(n, a, m, b, s) << '\n';
    }
    return 0;
}
