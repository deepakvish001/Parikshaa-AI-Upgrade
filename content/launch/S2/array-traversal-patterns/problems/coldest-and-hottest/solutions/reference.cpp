#include <bits/stdc++.h>
using namespace std;

// One walk, two answers. The answers go out through the two reference parameters.
// Both start at box 0, a real reading.
void coldestAndHottest(const vector<long long>& a, long long& lo, long long& hi) {
    lo = a[0];
    hi = a[0];  // viz: start
    for (int i = 1; i < (int)a.size(); i++) {
        if (a[i] < lo) {
            lo = a[i];  // viz: low
        }
        if (a[i] > hi) {
            hi = a[i];  // viz: high
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long lo, hi;
    coldestAndHottest(a, lo, hi);
    cout << lo << ' ' << hi << '\n';
    return 0;
}
