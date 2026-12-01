#include <bits/stdc++.h>
using namespace std;

// Wrong: the minimum starts at 0 instead of a[0]. When every reading is above 0,
// no reading is below 0, so it prints 0 as the coldest, a value that is not even in the input.
void coldestAndHottest(const vector<long long>& a, long long& lo, long long& hi) {
    lo = 0;
    hi = a[0];
    for (int i = 1; i < (int)a.size(); i++) {
        if (a[i] < lo) lo = a[i];
        if (a[i] > hi) hi = a[i];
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
