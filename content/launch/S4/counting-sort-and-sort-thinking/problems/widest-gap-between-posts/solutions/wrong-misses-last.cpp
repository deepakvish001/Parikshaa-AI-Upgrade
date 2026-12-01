#include <bits/stdc++.h>
using namespace std;

// Mistake: the loop stops at i < n - 1, so the gap between the last 2 posts, p[n - 2] and p[n - 1],
// is never measured.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> p(n);
    for (int i = 0; i < n; i++) cin >> p[i];
    sort(p.begin(), p.end());
    long long best = 0;
    for (int i = 1; i < n - 1; i++) {
        best = max(best, p[i] - p[i - 1]);
    }
    cout << best << "\n";
    return 0;
}
