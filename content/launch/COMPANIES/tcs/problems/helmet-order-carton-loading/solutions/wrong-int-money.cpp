#include <bits/stdc++.h>
using namespace std;

long long cheapestOrder(long long n, long long s, long long k, long long c, long long m, long long f) {
    long long tries[4] = {0, min(1LL, m), min(m, n / k), min(m, (n + k - 1) / k)};
    int best = (int)(n * s);
    for (int i = 0; i < 4; i++) {
        long long x = tries[i];
        long long cost = x * c + max(0LL, n - x * k) * s;
        if (x > 0) cost += f;
        best = min(best, (int)cost);  // viz: check
    }
    return best;
}

int main() {
    long long n, s, k, c, m, f;
    cin >> n >> s >> k >> c >> m >> f;
    cout << cheapestOrder(n, s, k, c, m, f) << '\n';
    return 0;
}
