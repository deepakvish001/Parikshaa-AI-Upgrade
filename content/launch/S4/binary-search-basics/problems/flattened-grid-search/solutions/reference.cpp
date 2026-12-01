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
        // Find the first place i with code >= x.
        int lo = 0, hi = total;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            int r = mid / m, c = mid % m;
            if (g[r][c] >= x) {   // viz: probe
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        if (lo < total && g[lo / m][lo % m] == x) {
            out += to_string(lo / m + 1);
            out += ' ';
            out += to_string(lo % m + 1);
        } else {
            out += "-1";
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
