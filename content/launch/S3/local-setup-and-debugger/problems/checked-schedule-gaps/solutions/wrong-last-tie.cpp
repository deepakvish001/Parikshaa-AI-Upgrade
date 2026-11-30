#include <bits/stdc++.h>
using namespace std;

// Bug: >= instead of >. When 2 pairs share the largest gap, the later pair overwrites the
// earlier one, so it prints the LAST pair with the largest gap, not the first.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> t(n);
    for (auto &x : t) cin >> x;
    sort(t.begin(), t.end());
    long long best = -1, a = 0, b = 0;
    for (int i = 1; i < n; i++) {
        long long g = t[i] - t[i - 1];
        if (g >= best) best = g, a = t[i - 1], b = t[i];
    }
    cout << best << ' ' << a << ' ' << b << '\n';
    return 0;
}
