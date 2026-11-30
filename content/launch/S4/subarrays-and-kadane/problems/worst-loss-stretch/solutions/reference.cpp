#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> v(n);
    for (auto& x : v) cin >> x;
    // Kadane for the smallest total. cur = smallest total of a stretch ending on the current day.
    // Totals reach -2 * 10^14, so long long. worst starts at day 1 alone, not at 0.
    long long cur = v[0];
    long long worst = v[0];  // viz: first
    for (int i = 1; i < n; i++) {
        long long x = v[i];
        if (cur > 0) {
            // The stretch so far is a profit, so it only makes the loss smaller: start fresh.
            cur = x;  // viz: fresh
        } else {
            // cur <= 0: carrying the earlier days makes the total smaller (or keeps it).
            cur += x;  // viz: extend
        }
        if (cur < worst) {
            worst = cur;  // viz: worse
        }
    }
    cout << worst << "\n";
    return 0;
}
