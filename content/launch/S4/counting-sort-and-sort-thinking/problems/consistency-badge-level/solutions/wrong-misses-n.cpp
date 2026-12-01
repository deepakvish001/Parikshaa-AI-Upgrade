#include <bits/stdc++.h>
using namespace std;

// Mistake: sorts in descending order and tries levels 1 .. n - 1 only, thinking "index n is
// out of range". When every score is at least n, the right level is n, but it prints n - 1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> s(n);
    for (auto& x : s) cin >> x;
    sort(s.rbegin(), s.rend());
    int ans = 0;
    for (int h = 1; h < n; h++) {
        if (s[h - 1] >= h) ans = h;  // the h-th best score is at least h
    }
    cout << ans << "\n";
    return 0;
}
