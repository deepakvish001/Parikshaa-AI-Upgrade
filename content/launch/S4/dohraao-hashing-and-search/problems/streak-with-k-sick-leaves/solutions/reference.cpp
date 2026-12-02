#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> d(n);
    for (auto &x : d) cin >> x;
    sort(d.begin(), d.end());
    d.erase(unique(d.begin(), d.end()), d.end());   // present days, sorted, each once
    // The window d[l..r] spans d[r] - d[l] + 1 days; r - l + 1 of them are present, so
    // (d[r] - d[l]) - (r - l) are missing and need a certificate. Keep that at most k.
    // Certificates left over extend the run past its last day, so a window gives (r - l + 1) + k.
    long long best = 0;
    long long l = 0;
    for (long long r = 0; r < (long long)d.size(); r++) {
        while ((d[r] - d[l]) - (r - l) > k) {
            l++;   // viz: shrink
        }
        best = max(best, r - l + 1);   // viz: grow
    }
    cout << best + k << '\n';
    return 0;
}
