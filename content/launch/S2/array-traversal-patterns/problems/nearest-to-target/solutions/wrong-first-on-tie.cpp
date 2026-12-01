#include <bits/stdc++.h>
using namespace std;

// Wrong: a new value wins only when its gap is strictly smaller. On a tie the value seen first
// stays, even when the later one is smaller, so "the smaller value on a tie" is broken.
long long nearestToTarget(const vector<long long>& a, long long t) {
    int n = a.size();
    long long best = a[0];
    long long bestGap = a[0] - t;
    if (bestGap < 0) bestGap = -bestGap;
    for (int i = 1; i < n; i++) {
        long long gap = a[i] - t;
        if (gap < 0) gap = -gap;
        if (gap < bestGap) {
            best = a[i];
            bestGap = gap;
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
