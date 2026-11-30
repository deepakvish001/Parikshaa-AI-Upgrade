#include <bits/stdc++.h>
using namespace std;

// Bug: forgets to sort. It compares each time with the one written just before it in the
// log, but the log is not in time order, so these are not neighbours on the timeline.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> t(n);
    for (auto &x : t) cin >> x;
    long long best = -1, a = 0, b = 0;
    for (int i = 1; i < n; i++) {
        long long lo = min(t[i], t[i - 1]), hi = max(t[i], t[i - 1]);
        if (hi - lo > best) best = hi - lo, a = lo, b = hi;
    }
    cout << best << ' ' << a << ' ' << b << '\n';
    return 0;
}
