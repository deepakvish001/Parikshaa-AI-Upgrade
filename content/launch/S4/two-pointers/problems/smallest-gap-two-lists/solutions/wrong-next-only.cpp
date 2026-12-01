#include <bits/stdc++.h>
using namespace std;

// Bug: for each bus of route A it looks only at the first bus of route B at the same time or
// later (or the last bus of B when there is none). It forgets the B bus just before a[i], which
// can be the closer one.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n), b(m);
    for (auto &x : a) cin >> x;
    for (auto &x : b) cin >> x;
    long long best = LLONG_MAX;
    int j = 0;
    for (int i = 0; i < n; i++) {
        while (j < m && b[j] < a[i]) j++;
        long long other = (j < m) ? b[j] : b[m - 1];
        best = min(best, llabs(a[i] - other));
    }
    cout << best << "\n";
    return 0;
}
