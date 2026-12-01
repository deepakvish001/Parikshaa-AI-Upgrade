#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> h(n);
    for (auto &x : h) cin >> x;
    sort(h.begin(), h.end());   // viz: sorted
    // after sorting, the best team is k students in a row: h[i] is the shortest, h[i + k - 1] the tallest
    int best = h[k - 1] - h[0];
    for (int i = 0; i + k - 1 < n; i++) {
        int diff = h[i + k - 1] - h[i];
        best = min(best, diff);   // viz: window
    }
    cout << best << '\n';
    return 0;
}
