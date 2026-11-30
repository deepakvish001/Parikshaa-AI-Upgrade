#include <bits/stdc++.h>
using namespace std;

// Wrong: the streak length goes back to 0 on a dry day, but the start day is set only once,
// on the first rainy day of the test, so a later longest streak reports the wrong start.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        int bestLen = 0, bestStart = 0, curLen = 0, curStart = 0;
        for (int i = 0; i < n; i++) {
            int r;
            cin >> r;
            if (r > 0) {
                if (curStart == 0) curStart = i + 1;
                curLen++;
                if (curLen > bestLen) {
                    bestLen = curLen;
                    bestStart = curStart;
                }
            } else {
                curLen = 0;
            }
        }
        cout << bestLen << ' ' << bestStart << '\n';
    }
    return 0;
}
