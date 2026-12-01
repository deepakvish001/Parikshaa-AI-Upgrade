#include <bits/stdc++.h>
using namespace std;

// Bug: it only asks that the 2 diagonal pegs are different and that the upper-right one is not
// below or left of the lower-left one (>= instead of >). 2 pegs on 1 vertical or horizontal line
// then pass, their "other corners" are the 2 pegs themselves, and a flat plot of area 0 is counted.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<long long, long long>> pts(n);
    for (auto& p : pts) cin >> p.first >> p.second;
    const long long B = 1000000001LL;
    unordered_set<long long> have;
    for (auto& p : pts) have.insert(p.first * B + p.second);
    long long ans = 0;
    for (int p = 0; p < n; p++) {
        for (int q = 0; q < n; q++) {
            if (p == q) continue;
            long long x1 = pts[p].first, y1 = pts[p].second;
            long long x2 = pts[q].first, y2 = pts[q].second;
            if (x2 >= x1 && y2 >= y1 && have.count(x1 * B + y2) && have.count(x2 * B + y1)) ans++;
        }
    }
    cout << ans << '\n';
    return 0;
}
