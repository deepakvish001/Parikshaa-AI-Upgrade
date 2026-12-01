#include <bits/stdc++.h>
using namespace std;

// Mistake: sets hi = sum(w) - 1, thinking "the whole load in 1 trip is the worst case, the answer
// is surely below it". With d = 1 the only answer is sum(w), and this prints sum(w) - 1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> w(n);
    int heaviest = 0, total = 0;
    for (auto& x : w) {
        cin >> x;
        heaviest = max(heaviest, x);
        total += x;
    }
    int lo = heaviest, hi = total - 1, ans = hi;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        int days = 1, load = 0;
        for (int x : w) {
            if (load + x > mid) {
                days++;
                load = x;
            } else {
                load += x;
            }
        }
        if (days <= d) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    cout << ans << "\n";
    return 0;
}
