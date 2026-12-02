#include <bits/stdc++.h>
using namespace std;

// Bug: compares with >= while scanning the categories, so on a tie the LAST tied category
// wins instead of the first one in the list.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const char *names[6] = {"misread", "edge-case", "overflow", "algorithm", "implementation", "time-limit"};
    int n, q;
    cin >> n >> q;
    vector<array<int, 6>> pre(n + 1);
    pre[0].fill(0);
    for (int i = 1; i <= n; i++) {
        int c;
        cin >> c;
        pre[i] = pre[i - 1];
        pre[i][c - 1]++;
    }
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        int best = 0, bestCnt = -1;
        for (int k = 0; k < 6; k++) {
            int cnt = pre[r][k] - pre[l - 1][k];
            if (cnt >= bestCnt) { bestCnt = cnt; best = k; }
        }
        out += names[best];
        out += ' ';
        out += to_string(bestCnt);
        out += '\n';
    }
    cout << out;
    return 0;
}
