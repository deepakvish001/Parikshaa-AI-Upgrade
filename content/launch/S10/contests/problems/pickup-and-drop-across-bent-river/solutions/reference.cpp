#include <bits/stdc++.h>
using namespace std;

// +1 if P is north of the river, -1 if south, 0 if on it.
int sideOf(const vector<pair<long long, long long>>& river, long long px, long long py) {
    int lo = 0, hi = (int)river.size() - 2;
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        if (river[mid].first <= px) lo = mid;
        else hi = mid - 1;
    }
    long long ax = river[lo].first, ay = river[lo].second;
    long long bx = river[lo + 1].first, by = river[lo + 1].second;
    long long cross = (bx - ax) * (py - ay) - (by - ay) * (px - ax);  // viz: side
    return (cross > 0) - (cross < 0);
}

// river goes from west to east; each order is {px, py, dx, dy}.
int droneOrders(const vector<pair<long long, long long>>& river, const vector<array<long long, 4>>& orders) {
    int total = 0;
    for (const auto& order : orders) {
        int first = sideOf(river, order[0], order[1]);
        int second = sideOf(river, order[2], order[3]);
        if (first * second < 0) total++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<pair<long long, long long>> river(k);
    for (auto& point : river) cin >> point.first >> point.second;
    int n;
    cin >> n;
    vector<array<long long, 4>> orders(n);
    for (auto& order : orders) cin >> order[0] >> order[1] >> order[2] >> order[3];
    cout << droneOrders(river, orders) << '\n';
    return 0;
}
