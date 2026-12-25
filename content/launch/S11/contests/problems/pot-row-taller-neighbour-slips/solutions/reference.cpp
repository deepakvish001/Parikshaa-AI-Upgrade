#include <bits/stdc++.h>
using namespace std;

int countRows(int n, const vector<int>& slips) {
    const long long mod = 998244353;
    vector<vector<long long>> ways(3, vector<long long>(n + 2, 0));
    ways[0][0] = 1;
    for (int i = 0; i < n; i++) {
        int want = slips[i];
        vector<vector<long long>> nw(3, vector<long long>(n + 2, 0));
        for (long long j = 0; j <= i; j++) {
            long long x = ways[0][j], y = ways[1][j], z = ways[2][j];
            if (want == -1 || want == 2) {
                nw[0][j + 1] += x * (j + 1);
                nw[1][j + 1] += y * j;
                if (j) nw[2][j + 1] += z * (j - 1);
            }
            if (want == -1 || want == 1) {
                if (j) {
                    nw[0][j] += x * (2 * j);
                    nw[1][j] += y * (2 * j - 1);
                    nw[2][j] += z * (2 * j - 2);
                }
                nw[1][j + 1] += 2 * x;
                nw[2][j + 1] += y;
            }
            if (want == -1 || want == 0) {
                if (j >= 2) {
                    nw[0][j - 1] += x * (j - 1);
                    nw[1][j - 1] += y * (j - 1);
                    nw[2][j - 1] += z * (j - 1);
                }
                if (j) {
                    nw[1][j] += 2 * x;
                    nw[2][j] += y;
                } else {
                    nw[2][1] += x;
                }
            }
        }
        for (auto& line : nw)
            for (auto& v : line) v %= mod;
        ways = nw;  // viz: pot
    }
    return (int)ways[2][1];
}

int main() {
    int n;
    cin >> n;
    vector<int> slips(n);
    for (int& s : slips) cin >> s;
    cout << countRows(n, slips) << '\n';
    return 0;
}
