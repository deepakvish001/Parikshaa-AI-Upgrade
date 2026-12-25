#include <bits/stdc++.h>
using namespace std;

// points are the sensor positions. Return the number of triples with positive area.
long long countTriangles(vector<pair<int, int>> points) {
    sort(points.begin(), points.end());
    vector<pair<pair<int, int>, long long>> spots;
    for (const auto& p : points) {
        if (!spots.empty() && spots.back().first == p) spots.back().second++;
        else spots.push_back({p, 1});
    }
    long long n = points.size(), bad = 0, later = n;
    vector<pair<int, long long>> dirs;
    for (size_t i = 0; i < spots.size(); i++) {
        long long w = spots[i].second;
        later -= w;
        bad += w * (w - 1) * (w - 2) / 6 + w * (w - 1) / 2 * later;
        dirs.clear();
        for (size_t j = i + 1; j < spots.size(); j++) {
            int dx = spots[j].first.first - spots[i].first.first;
            int dy = spots[j].first.second - spots[i].first.second;
            int g = __gcd(dx, abs(dy));
            dirs.push_back({dx / g * 100003 + dy / g, spots[j].second});
        }
        sort(dirs.begin(), dirs.end());
        long long before = 0;
        for (size_t k = 0; k < dirs.size(); k++) {
            if (k == 0 || dirs[k].first != dirs[k - 1].first) before = 0;
            long long u = dirs[k].second;
            bad += w * (before * u + u * (u - 1) / 2);  // viz: pair
            before += u;
        }
    }
    return n * (n - 1) * (n - 2) / 6 - bad;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> points(n);
    for (auto& p : points) cin >> p.first >> p.second;
    cout << countTriangles(points) << '\n';
    return 0;
}
