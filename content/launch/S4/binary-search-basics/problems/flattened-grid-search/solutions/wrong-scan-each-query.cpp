#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every asked code it walks the whole rack, shelf by shelf. That is O(n * m) per
// question, about 1.6 * 10^10 steps for 80000 slots and 2 * 10^5 mostly missing codes.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<vector<long long>> g(n, vector<long long>(m));
    for (auto &row : g)
        for (auto &v : row) cin >> v;
    string out;
    while (q--) {
        long long x;
        cin >> x;
        int fr = -1, fc = -1;
        for (int r = 0; r < n && fr < 0; r++)
            for (int c = 0; c < m; c++)
                if (g[r][c] == x) {
                    fr = r;
                    fc = c;
                    break;
                }
        if (fr >= 0) out += to_string(fr + 1) + " " + to_string(fc + 1);
        else out += "-1";
        out += '\n';
    }
    cout << out;
    return 0;
}
