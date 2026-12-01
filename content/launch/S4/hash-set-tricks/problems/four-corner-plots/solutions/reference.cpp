#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<long long, long long>> pts(n);
    for (auto& p : pts) cin >> p.first >> p.second;
    const long long B = 1000000001LL;     // every y is below B, so x * B + y is a unique key
    unordered_set<long long> have;        // all pegs, 1 number per peg
    have.reserve(2 * n + 1);
    for (auto& p : pts) have.insert(p.first * B + p.second);
    sort(pts.begin(), pts.end());         // by x, then by y
    long long ans = 0;
    for (int p = 0; p < n; p++) {
        long long x1 = pts[p].first, y1 = pts[p].second;   // viz: corner
        for (int q = p + 1; q < n; q++) {
            long long x2 = pts[q].first, y2 = pts[q].second;
            // (x1, y1) is the lower-left corner and (x2, y2) the upper-right one;
            // the plot exists when the other 2 corners are pegs too
            if (x2 > x1 && y2 > y1 && have.count(x1 * B + y2) && have.count(x2 * B + y1)) {
                ans++;   // viz: plot
            }
        }
    }
    cout << ans << '\n';
    return 0;
}
