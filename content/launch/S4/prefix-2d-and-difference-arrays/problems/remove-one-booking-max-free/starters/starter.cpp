#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int D, n;
    cin >> D >> n;
    vector<int> L(n), R(n);   // booking k covers days L[k]..R[k]
    for (int k = 0; k < n; k++) cin >> L[k] >> R[k];
    // TODO: count how many bookings cover each day
    // TODO: find the booking whose cancel frees the fewest days
    int best = 0;   // TODO: the most days that stay booked
    cout << best << '\n';
    return 0;
}
