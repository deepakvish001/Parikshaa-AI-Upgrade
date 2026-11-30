#include <bits/stdc++.h>
using namespace std;

// Bug: greedy. Takes the best single block first (for the first club), then the best block in
// the days that are left (for the second). The best 2 blocks often split the best 1 block:
// for 6 -1 6 the best block is all 3 days (11), but 6 and 6 give 12.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long best = LLONG_MIN, cur = 0;
    int start = 0, bs = 0, be = 0;
    for (int i = 0; i < n; i++) {
        if (cur <= 0) { cur = a[i]; start = i; }
        else cur += a[i];
        if (cur > best) { best = cur; bs = start; be = i; }
    }
    // best block in the days before bs and after be
    long long second = LLONG_MIN;
    auto scan = [&](int lo, int hi) {
        long long c = 0;
        for (int i = lo; i <= hi; i++) {
            c = a[i] + max(c, 0LL);
            second = max(second, c);
        }
    };
    scan(0, bs - 1);
    scan(be + 1, n - 1);
    if (second == LLONG_MIN) second = 0;   // nothing is left: the second club gets nothing
    cout << best + second << '\n';
    return 0;
}
