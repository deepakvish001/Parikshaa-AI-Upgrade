#include <bits/stdc++.h>
using namespace std;

struct RunInfo {
    int length;
    int value;
};

// Wrong: compares a block with the best only when the block ends, that is, when a different
// value arrives. The last block never ends inside the loop, and there is no check after the
// loop, so the last block is never compared (and with n = 1 nothing is compared at all).
RunInfo longestSameRun(const vector<int>& a) {
    int n = a.size();
    int bestLen = 0;
    int bestVal = a[0];
    int cur = 1;
    for (int i = 1; i < n; i++) {
        if (a[i] == a[i - 1]) {
            cur++;
        } else {
            if (cur > bestLen) {
                bestLen = cur;
                bestVal = a[i - 1];
            }
            cur = 1;
        }
    }
    return {bestLen, bestVal};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    RunInfo r = longestSameRun(a);
    cout << r.length << ' ' << r.value << '\n';
    return 0;
}
