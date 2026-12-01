#include <bits/stdc++.h>
using namespace std;

// Bug: a stretch is only compared with the best when a different height ends it.
// The last stretch never meets a different height, so it is never compared:
// for 1 2 3 3 3 it prints "1 1" instead of "3 3", and for 5 equal heights "0 1".
int main() {
    int n;
    cin >> n;
    vector<int> h(n);
    for (auto& x : h) cin >> x;
    int bestLen = 0, bestStart = 0, runStart = 0;
    for (int i = 1; i < n; i++) {
        if (h[i] != h[i - 1]) {
            if (i - runStart > bestLen) {
                bestLen = i - runStart;
                bestStart = runStart;
            }
            runStart = i;
        }
    }
    cout << bestLen << " " << bestStart + 1 << "\n";
    return 0;
}
