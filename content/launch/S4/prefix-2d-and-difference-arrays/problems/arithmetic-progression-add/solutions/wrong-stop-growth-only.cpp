#include <bits/stdc++.h>
using namespace std;

// Bug: cleans up the second-order difference like a plain difference array, with only -1 at r + 1.
// That stops the growth after seat r, but it never takes back the r - l + 1 laddoos, so every
// seat after r keeps getting r - l + 1 laddoos from that round.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> e(n + 3, 0);
    for (int k = 0; k < m; k++) {
        int l, r;
        cin >> l >> r;
        e[l] += 1;
        e[r + 1] -= 1;
    }
    string out;
    long long slope = 0, a = 0;
    for (int j = 1; j <= n; j++) {
        slope += e[j];
        a += slope;
        out += to_string(a);
        out += (j < n ? ' ' : '\n');
    }
    cout << out;
    return 0;
}
