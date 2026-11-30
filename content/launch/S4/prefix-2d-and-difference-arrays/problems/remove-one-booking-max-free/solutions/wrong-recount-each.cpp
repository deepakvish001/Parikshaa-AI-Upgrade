#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for each booking it cancels, it rebuilds the whole coverage of the other
// n - 1 bookings with a fresh difference array and counts the booked days. That is
// O(n * (n + D)), about 5 * 10^10 steps for 5 * 10^4 bookings over 10^6 days.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int D, n;
    cin >> D >> n;
    vector<int> L(n), R(n);
    for (int k = 0; k < n; k++) cin >> L[k] >> R[k];
    vector<int> d(D + 2);
    int best = 0;
    for (int skip = 0; skip < n; skip++) {
        fill(d.begin(), d.end(), 0);
        for (int k = 0; k < n; k++) {
            if (k == skip) continue;
            d[L[k]] += 1;
            d[R[k] + 1] -= 1;
        }
        int cover = 0, booked = 0;
        for (int day = 1; day <= D; day++) {
            cover += d[day];
            if (cover > 0) booked++;
        }
        best = std::max(best, booked);
    }
    cout << best << '\n';
    return 0;
}
