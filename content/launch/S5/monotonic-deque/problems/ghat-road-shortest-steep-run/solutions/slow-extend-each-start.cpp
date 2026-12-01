#include <bits/stdc++.h>
using namespace std;

// Slow idea: from every start, extend to the right with a running max and min until the run is steep.
// Correct, but O(n^2) when steep runs are long or missing: about 5 * 10^9 steps for n = 100000.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    int best = -1;
    for (int l = 0; l < n; l++) {
        long long top = h[l], low = h[l];
        for (int r = l; r < n; r++) {
            top = max(top, h[r]);
            low = min(low, h[r]);
            if (top - low >= d) {
                if (best == -1 || r - l + 1 < best) best = r - l + 1;
                break;
            }
        }
    }
    cout << best << '\n';
    return 0;
}
