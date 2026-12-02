#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: tries every split a + b = n. For n near 10^9 that is
// 5 * 10^8 gcd calls for 1 trip.
long long gcd_ll(long long x, long long y) {
    while (y) {
        long long r = x % y;
        x = y;
        y = r;
    }
    return x;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        long long best = LLONG_MAX, ba = 0;
        for (long long a = 1; a <= n / 2; a++) {
            long long b = n - a;
            long long beat = a / gcd_ll(a, b) * b;
            if (beat < best) {
                best = beat;
                ba = a;
            }
        }
        cout << best << " " << ba << " " << n - ba << "\n";
    }
    return 0;
}
