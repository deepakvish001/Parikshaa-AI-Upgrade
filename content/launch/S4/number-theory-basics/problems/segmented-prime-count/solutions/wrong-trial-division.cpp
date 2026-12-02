#include <bits/stdc++.h>
using namespace std;

// Mistake (too slow): tests every number of the range by trial division up to its square root.
// Near 10^12 each prime costs about 5 * 10^5 divisions, and a window of 10^6 holds about 36000
// primes: about 2 * 10^10 divisions per window.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long L, R;
        cin >> L >> R;
        long long cnt = 0;
        for (long long x = L; x <= R; x++) {
            if (x < 2) continue;
            bool prime = true;
            if (x % 2 == 0) prime = (x == 2);
            else
                for (long long d = 3; d * d <= x; d += 2)
                    if (x % d == 0) { prime = false; break; }
            if (prime) cnt++;
        }
        cout << cnt << "\n";
    }
    return 0;
}
