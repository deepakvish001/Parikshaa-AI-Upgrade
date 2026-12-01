#include <bits/stdc++.h>
using namespace std;

// Bug: only tries the widest pair (first and last pole) and every pair of neighbours,
// thinking the best sheet is either as wide as possible or between 2 poles next to each other.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    long long best = (long long)(n - 1) * min(h[0], h[n - 1]);
    for (int i = 0; i + 1 < n; i++) best = max(best, min(h[i], h[i + 1]));
    cout << best << '\n';
    return 0;
}
