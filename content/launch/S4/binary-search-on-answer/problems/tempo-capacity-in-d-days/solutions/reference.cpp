#include <bits/stdc++.h>
using namespace std;

// Load parcels in order; when the next one does not fit, the tempo leaves and a new day starts.
// cap >= max(w), so every parcel fits on an empty tempo.
int daysAt(const vector<int>& w, int cap) {
    int days = 1, load = 0;
    for (int x : w) {
        if (load + x > cap) {
            days++;
            load = x;
        } else {
            load += x;
        }
    }
    return days;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> w(n);
    int heaviest = 0, total = 0;  // total <= 5 * 10^8, so an int is enough here
    for (auto& x : w) {
        cin >> x;
        heaviest = max(heaviest, x);
        total += x;
    }
    // Decision: can a tempo of capacity cap ship all parcels, in order, in d days? If cap works, cap + 1 works.
    // lo = max(w): a smaller tempo cannot carry the heaviest parcel. hi = sum(w): 1 day carries everything.
    int lo = heaviest, hi = total;
    int ans = hi;  // viz: range
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        int days = daysAt(w, mid);  // viz: mid
        if (days <= d) {
            ans = mid;
            hi = mid - 1;  // viz: yes
        } else {
            lo = mid + 1;  // viz: no
        }
    }
    cout << ans << "\n";
    return 0;
}
