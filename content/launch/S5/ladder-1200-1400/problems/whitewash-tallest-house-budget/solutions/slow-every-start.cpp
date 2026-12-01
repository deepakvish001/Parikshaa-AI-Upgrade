#include <bits/stdc++.h>
using namespace std;

// Correct but slow: for every start l, extend the run to the right with a running maximum until it
// costs too much. When the budget is large, every start walks to the end of the lane: about
// n^2 / 2 = 2 * 10^10 steps for n = 200000.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long budget;
    cin >> n >> budget;
    vector<long long> h(n);
    for (auto& v : h) cin >> v;
    int bestLen = 0, bestStart = 0;
    for (int l = 0; l < n; l++) {
        long long mx = 0;
        for (int r = l; r < n; r++) {
            mx = max(mx, h[r]);
            if (mx * (r - l + 1) > budget) break;
            if (r - l + 1 > bestLen) {
                bestLen = r - l + 1;
                bestStart = l + 1;
            }
        }
    }
    cout << bestLen << " " << bestStart << "\n";
    return 0;
}
