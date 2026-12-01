#include <bits/stdc++.h>
using namespace std;

// Mistake: assumes the best pair always uses the first day or the last day. It checks the
// farthest day that can follow day 1, and the earliest day that can come before day n.
// The best pair can sit strictly inside, for example 9 2 5 3 1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    int best = 0;
    for (int j = n - 1; j >= 0; j--)
        if (a[j] >= a[0]) { best = max(best, j); break; }
    for (int i = 0; i < n; i++)
        if (a[i] <= a[n - 1]) { best = max(best, n - 1 - i); break; }
    cout << best << "\n";
    return 0;
}
