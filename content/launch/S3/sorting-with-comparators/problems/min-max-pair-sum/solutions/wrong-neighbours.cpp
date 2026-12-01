#include <bits/stdc++.h>
using namespace std;

// Bug: sorts, then pairs neighbours: a[0] with a[1], a[2] with a[3], ... That puts the 2 longest
// jobs on the same machine, the worst choice for the largest sum.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(2 * n);
    for (auto& x : a) cin >> x;
    sort(a.begin(), a.end());
    long long best = 0;
    for (int i = 0; i < 2 * n; i += 2) best = max(best, a[i] + a[i + 1]);
    cout << best << '\n';
    return 0;
}
