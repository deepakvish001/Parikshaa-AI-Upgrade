#include <bits/stdc++.h>
using namespace std;

// points holds n pairs {x, y}. Return true or false.
bool isMirrored(int n, const vector<pair<int, int>>& points) {
    set<pair<int, int>> seen(points.begin(), points.end());
    int low = points[0].first, high = points[0].first;
    for (auto& p : points) {
        if (p.first < low) low = p.first;
        if (p.first > high) high = p.first;
    }
    for (int i = 0; i < n; i++) {
        if (!seen.count({2 * ((low + high) / 2) - points[i].first, points[i].second}))  // viz: check
            return false;
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> points(n);
    for (auto& p : points) cin >> p.first >> p.second;
    cout << (isMirrored(n, points) ? "YES" : "NO") << '\n';
    return 0;
}
