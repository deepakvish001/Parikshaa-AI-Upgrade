#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int D, n;
    cin >> D >> n;
    vector<int> L(n), R(n);
    // Layer 1: a difference array of the bookings. d[D + 1] catches a booking that ends on day D.
    vector<int> d(D + 2, 0);
    for (int k = 0; k < n; k++) {
        cin >> L[k] >> R[k];
        d[L[k]] += 1;
        d[R[k] + 1] -= 1;
    }
    // Layer 2: 1 pass over the days. c[day] = bookings that cover the day; booked counts the days
    // with c >= 1; one[day] = days 1..day with c == 1 (only 1 booking holds them).
    vector<int> c(D + 1, 0), one(D + 1, 0);
    int booked = 0;
    for (int day = 1; day <= D; day++) {
        c[day] = c[day - 1] + d[day];
        if (c[day] > 0) booked++;
        one[day] = one[day - 1] + (c[day] == 1 ? 1 : 0);   // viz: day
    }
    // Cancelling booking k frees exactly its days with c == 1. Cancel the one that frees the fewest.
    int least = D + 1;
    for (int k = 0; k < n; k++) {
        int l = L[k], r = R[k];
        int lost = one[r] - one[l - 1];
        least = std::min(least, lost);   // viz: booking
    }
    cout << booked - least << '\n';
    return 0;
}
