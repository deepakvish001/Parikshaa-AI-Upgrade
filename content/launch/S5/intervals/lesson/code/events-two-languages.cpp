#include <bits/stdc++.h>
using namespace std;

// Events in C++: vector<pair<int,int>> of (time, change). The default pair order sorts by
// time, then by change, so -1 (end) comes before +1 (start) at the same time: right for [s, e).
int sweep(const vector<pair<int, int>>& ev) {
    int cur = 0, best = 0;
    for (auto [t, d] : ev) {
        cur += d;
        best = max(best, cur);
    }
    return best;
}

int main() {
    vector<pair<int, int>> v = {{0, 30}, {5, 20}, {15, 45}, {20, 35}, {30, 50}, {40, 60}, {45, 55}};
    vector<pair<int, int>> ev;
    for (auto [s, e] : v) ev.push_back({s, +1});  // all starts first ...
    for (auto [s, e] : v) ev.push_back({e, -1});  // ... then all ends

    vector<pair<int, int>> a = ev;
    sort(a.begin(), a.end());
    cout << "sort by (time, change): " << sweep(a) << "\n";

    vector<pair<int, int>> b = ev;  // a bug: time only, so ties keep the input order (starts first)
    stable_sort(b.begin(), b.end(), [](const pair<int, int>& x, const pair<int, int>& y) { return x.first < y.first; });
    cout << "sort by time only: " << sweep(b) << "\n";

    map<int, int> cal;  // the calendar way: time -> total change, in key order
    for (auto [s, e] : v) {
        cal[s]++;
        cal[e]--;
    }
    int cur = 0, best = 0;
    for (auto [t, d] : cal) {
        cur += d;
        best = max(best, cur);
    }
    cout << "calendar map: " << best << "\n";
}
