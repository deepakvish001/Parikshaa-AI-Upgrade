#include <bits/stdc++.h>
using namespace std;

// For every first dish walks up to W dishes to the right with a running minimum: correct, but O(n * W),
// about 5 * 10^9 steps when W is close to n = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, W;
    cin >> n >> W;
    vector<int> a(n);
    for (auto& v : a) cin >> v;
    long long total = 0;
    for (int l = 0; l < n; l++) {
        int low = INT_MAX;
        for (int r = l; r < n && r < l + W; r++) {
            low = min(low, a[r]);
            total += low;
        }
    }
    cout << total << '\n';
    return 0;
}
