#include <bits/stdc++.h>
using namespace std;

// Bug: starts the best difference at 0 and keeps the minimum, so it prints 0 for every test.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> h(n);
    for (auto &x : h) cin >> x;
    sort(h.begin(), h.end());
    int best = 0;
    for (int i = 0; i + k - 1 < n; i++) best = min(best, h[i + k - 1] - h[i]);
    cout << best << '\n';
    return 0;
}
