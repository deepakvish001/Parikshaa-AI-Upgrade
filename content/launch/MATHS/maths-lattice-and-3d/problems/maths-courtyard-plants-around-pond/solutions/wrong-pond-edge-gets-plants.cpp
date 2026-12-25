#include <bits/stdc++.h>
using namespace std;

static void measure(const vector<pair<long long, long long>>& p, long long& area2, long long& border) {
    area2 = border = 0;
    auto prev = p.back();
    for (const auto& cur : p) {
        area2 += prev.first * cur.second - cur.first * prev.second;
        long long a = llabs(cur.first - prev.first), b = llabs(cur.second - prev.second);
        while (b) {
            long long r = a % b;
            a = b;
            b = r;
        }
        border += a;  // viz: side
        prev = cur;
    }
    area2 = llabs(area2);
}

// outer and pond are the corners in order. Return the number of plants.
long long countPlants(const vector<pair<long long, long long>>& outer, const vector<pair<long long, long long>>& pond) {
    long long big, wall, small, edge;
    measure(outer, big, wall);
    measure(pond, small, edge);
    return (big - wall + 2) / 2 - (small - edge + 2) / 2;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n;
    vector<pair<long long, long long>> outer(n);
    for (auto& p : outer) cin >> p.first >> p.second;
    cin >> m;
    vector<pair<long long, long long>> pond(m);
    for (auto& p : pond) cin >> p.first >> p.second;
    cout << countPlants(outer, pond) << '\n';
    return 0;
}
