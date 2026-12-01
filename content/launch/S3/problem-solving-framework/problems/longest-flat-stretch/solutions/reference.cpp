#include <bits/stdc++.h>
using namespace std;

// One pass. i == n acts as a wall after the last point, so the last stretch is closed too.
// Strict > keeps the earliest stretch on a tie.
pair<int, int> longestFlat(const vector<int>& h) {
    int n = h.size();
    int bestLen = 0, bestStart = 0;
    int runStart = 0;
    for (int i = 1; i <= n; i++) {
        if (i == n || h[i] != h[i - 1]) {
            int runLen = i - runStart;                    // viz: close
            if (runLen > bestLen) {
                bestLen = runLen; bestStart = runStart;   // viz: better
            }
            runStart = i;                                 // viz: open
        }
    }
    return {bestLen, bestStart + 1};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    auto [len, start] = longestFlat(h);
    cout << len << ' ' << start << '\n';
    return 0;
}
