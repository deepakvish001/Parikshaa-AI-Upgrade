#include <bits/stdc++.h>
using namespace std;

// Bug: "the best profit is the highest price minus the lowest price". That ignores the
// order of the days: on sample 2 the highest price (9, day 1) comes before the lowest
// (1, day 5), so it prints 8 5 1, a trade that sells before it buys.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> p(n + 1);
    for (int i = 1; i <= n; i++) cin >> p[i];
    int lo = 1, hi = 1;
    for (int i = 2; i <= n; i++) {
        if (p[i] < p[lo]) lo = i;
        if (p[i] > p[hi]) hi = i;
    }
    long long best = p[hi] - p[lo];
    if (best > 0) cout << best << " " << lo << " " << hi << "\n";
    else cout << "0 0 0\n";
    return 0;
}
