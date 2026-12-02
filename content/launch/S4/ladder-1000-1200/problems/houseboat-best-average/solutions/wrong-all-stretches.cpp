#include <bits/stdc++.h>
using namespace std;

// Too slow: tries every stretch of at least k days with prefix sums. Correct, but about
// n^2 / 2 = 2 * 10^10 stretches when n = 2 * 10^5 and k is small.
static long long floor_div(long long a, long long b) {  // b > 0; rounds down, also for a < 0
    long long q = a / b;
    if (a % b != 0 && a < 0) q--;
    return q;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> P(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        P[i] = P[i - 1] + x;
    }
    long long best = LLONG_MIN;
    for (int l = 0; l < n; l++)
        for (int r = l + k; r <= n; r++)
            best = max(best, floor_div(P[r] - P[l], r - l));
    cout << best << "\n";
    return 0;
}
