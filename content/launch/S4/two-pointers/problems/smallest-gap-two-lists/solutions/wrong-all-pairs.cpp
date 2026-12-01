#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: compares every bus of route A with every bus of route B. For 10^5 buses
// on each route that is 10^10 comparisons.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n), b(m);
    for (auto &x : a) cin >> x;
    for (auto &x : b) cin >> x;
    long long best = LLONG_MAX;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++)
            best = min(best, llabs(a[i] - b[j]));
    cout << best << "\n";
    return 0;
}
