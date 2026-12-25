#include <bits/stdc++.h>
using namespace std;

// nails[i] is {x, y}. Return the number of pairs.
long long countThreads(int R, const vector<pair<int, int>>& nails) {
    const double PI = acos(-1.0), eps = 1e-11;
    int n = nails.size();
    vector<pair<double, double>> arcs;
    vector<double> starts, around;
    for (auto [x, y] : nails) {
        double half = acos(R / hypot((double)x, (double)y));
        double start = atan2((double)y, (double)x) - half;
        while (start < 0) start += 2 * PI;
        arcs.push_back({start, start + 2 * half});  // viz: arc
        starts.push_back(start);
    }
    sort(starts.begin(), starts.end());
    for (int turn = -1; turn <= 1; turn++)
        for (double s : starts) around.push_back(s + turn * 2 * PI);
    long long inside = 0, equal = 0;
    for (auto [start, end] : arcs) {
        long long first = lower_bound(around.begin(), around.end(), start - eps) - around.begin();
        inside += upper_bound(around.begin(), around.end(), end + eps) - around.begin() - first - 1;
        equal += upper_bound(around.begin(), around.end(), start + eps) - around.begin() - first - 1;
    }
    return inside - equal / 2;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, R;
    cin >> n >> R;
    vector<pair<int, int>> nails(n);
    for (auto& p : nails) cin >> p.first >> p.second;
    cout << countThreads(R, nails) << '\n';
    return 0;
}
