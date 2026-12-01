#include <bits/stdc++.h>
using namespace std;

// After sorting, the closest pair sits side by side. A gap is at most 2 * 10^9: it fits in int,
// but only just, so we keep the values and gaps in long long to be safe.
long long closestGap(vector<long long>& a) {
    sort(a.begin(), a.end());
    long long best = a[1] - a[0];              // viz: first
    for (int i = 1; i + 1 < (int)a.size(); i++) {
        long long gap = a[i + 1] - a[i];       // viz: gap
        if (gap < best) {
            best = gap;                        // viz: better
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << closestGap(a) << '\n';
    return 0;
}
