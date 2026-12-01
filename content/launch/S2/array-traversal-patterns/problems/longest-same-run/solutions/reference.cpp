#include <bits/stdc++.h>
using namespace std;

struct RunInfo {
    int length;
    int value;
};

// cur is the length of the block that ends at box i. A box equal to the one before
// makes the block longer; any other box starts a new block of length 1.
// Comparing at every step means the last block is checked too, and strict > keeps the first block on a tie.
RunInfo longestSameRun(const vector<int>& a) {
    int n = a.size();
    int bestLen = 1;
    int bestVal = a[0];
    int cur = 1;
    for (int i = 1; i < n; i++) {
        if (a[i] == a[i - 1]) {
            cur++;
        } else {
            cur = 1;
        }
        if (cur > bestLen) {  // viz: step
            bestLen = cur;
            bestVal = a[i];  // viz: record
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
