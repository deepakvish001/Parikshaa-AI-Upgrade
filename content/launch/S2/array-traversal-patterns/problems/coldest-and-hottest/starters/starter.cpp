#include <bits/stdc++.h>
using namespace std;

// Put the smallest reading of a into lo and the largest into hi.
// lo and hi are references: what you assign here is seen by main. Find both in one walk.
void coldestAndHottest(const vector<long long>& a, long long& lo, long long& hi) {
    lo = 0;
    hi = 0;
    // TODO: your code here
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
