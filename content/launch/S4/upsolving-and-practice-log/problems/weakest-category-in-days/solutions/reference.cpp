#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const char *names[6] = {"misread", "edge-case", "overflow", "algorithm", "implementation", "time-limit"};
    int n, q;
    cin >> n >> q;
    // pre[i][k] = how many of the entries 1..i have category k + 1; pre[0] is all zeros
    vector<array<int, 6>> pre(n + 1);
    pre[0].fill(0);
    for (int i = 1; i <= n; i++) {
        int c;
        cin >> c;
        pre[i] = pre[i - 1];
        pre[i][c - 1]++;   // viz: entry
    }
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        int cnts[6];
        for (int k = 0; k < 6; k++) cnts[k] = pre[r][k] - pre[l - 1][k];
        int best = 0;
        for (int k = 1; k < 6; k++)
            if (cnts[k] > cnts[best]) best = k;   // strict: a tie keeps the smaller category
        out += names[best];   // viz: query
        out += ' ';
        out += to_string(cnts[best]);
        out += '\n';
    }
    cout << out;
    return 0;
}
