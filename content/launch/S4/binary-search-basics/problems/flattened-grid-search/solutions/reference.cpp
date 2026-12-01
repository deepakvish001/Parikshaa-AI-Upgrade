#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<vector<long long>> g(n, vector<long long>(m));
    for (auto &row : g)
        for (auto &v : row) cin >> v;
    int total = n * m;
    string out;
    while (q--) {
        long long x;
        cin >> x;
        // Read the rack as 1 sorted list: reading place i is shelf i / m, slot i % m.
        // The plain search template over the places 0..total - 1.
        int lo = 0, hi = total - 1, fr = -1, fc = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int r = mid / m, c = mid % m;
            if (g[r][c] == x) {   // viz: probe
                fr = r;
                fc = c;
                break;
            }
            if (g[r][c] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        if (fr >= 0) {
            out += to_string(fr + 1);
            out += ' ';
            out += to_string(fc + 1);
        } else {
            out += "-1";
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
