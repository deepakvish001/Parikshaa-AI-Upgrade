#include <bits/stdc++.h>
using namespace std;

// Start from box 0. A value wins if its gap to t is smaller, or the gap is equal and the value is smaller.
// A gap can reach 4000000000, so it is a long long.
long long nearestToTarget(const vector<long long>& a, long long t) {
    int n = a.size();
    long long best = a[0];
    long long bestGap = a[0] - t;
    if (bestGap < 0) bestGap = -bestGap;
    for (int i = 1; i < n; i++) {
        long long gap = a[i] - t;
        if (gap < 0) gap = -gap;
        if (gap < bestGap || (gap == bestGap && a[i] < best)) {  // viz: look
            best = a[i];
            bestGap = gap;  // viz: closer
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << nearestToTarget(a, t) << '\n';
    return 0;
}
