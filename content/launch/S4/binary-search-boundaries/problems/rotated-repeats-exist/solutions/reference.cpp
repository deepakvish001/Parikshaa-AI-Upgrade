#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // The turn t: the index just after the only drop a[i - 1] > a[i], or 0 when there is no drop.
    // With repeated prices a binary search cannot find it faster than O(n) in the worst case,
    // so we walk the list once, before the questions.
    int t = 0;
    for (int i = 1; i < n; i++) {
        if (a[i - 1] > a[i]) {
            t = i;   // viz: turn
            break;
        }
    }
    // Run 1 is a[0..t-1] (prices >= a[0]), run 2 is a[t..n-1] (prices <= a[0]). Both are sorted.
    string out;
    while (q--) {
        long long x;
        cin >> x;
        int lo, hi;
        if (t > 0 && x >= a[0]) {
            lo = 0;
            hi = t - 1;
        } else {
            lo = t;
            hi = n - 1;
        }
        bool found = false;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;   // viz: probe
            if (a[mid] == x) {
                found = true;
                break;
            }
            if (a[mid] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        out += found ? "YES\n" : "NO\n";   // viz: answer
    }
    cout << out;
    return 0;
}
