#include <bits/stdc++.h>
using namespace std;

// points holds the corners in order. Return the number of lamps.
long long evenLamps(const vector<pair<long long, long long>>& points) {
    long long total = 0;
    int n = points.size();
    for (int i = 0; i < n; i++) {
        long long x = points[i].first, y = points[i].second;
        long long dx = points[(i + 1) % n].first - x;
        long long dy = points[(i + 1) % n].second - y;
        long long g = llabs(dx), rest = llabs(dy);
        while (rest) {
            long long r = g % rest;
            g = rest; rest = r;
        }
        bool evenStart = (x + y) % 2 == 0;
        long long add;
        if ((dx / g + dy / g) % 2 == 0) {
            add = evenStart ? g : 0;
        } else {
            add = evenStart ? (g + 1) / 2 : g / 2;
        }
        total += add;  // viz: side
    }
    for (int i = 0; i < n; i++) total += (points[i].first + points[i].second) % 2 == 0;
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<long long, long long>> points(n);
    for (auto& p : points) cin >> p.first >> p.second;
    cout << evenLamps(points) << '\n';
    return 0;
}
