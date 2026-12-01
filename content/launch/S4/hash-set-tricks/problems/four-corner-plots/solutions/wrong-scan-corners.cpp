#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every diagonal pair it searches the whole list of pegs for each of
// the other 2 corners. That is O(n^3): about 2 * 10^6 pairs times 2000 pegs = 4 * 10^9 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<long long, long long>> pts(n);
    for (auto& p : pts) cin >> p.first >> p.second;
    long long ans = 0;
    for (int p = 0; p < n; p++) {
        for (int q = 0; q < n; q++) {
            long long x1 = pts[p].first, y1 = pts[p].second;
            long long x2 = pts[q].first, y2 = pts[q].second;
            if (x2 <= x1 || y2 <= y1) continue;
            bool c1 = false, c2 = false;
            for (int r = 0; r < n; r++) {
                if (pts[r].first == x1 && pts[r].second == y2) c1 = true;
                if (pts[r].first == x2 && pts[r].second == y1) c2 = true;
            }
            if (c1 && c2) ans++;
        }
    }
    cout << ans << '\n';
    return 0;
}
