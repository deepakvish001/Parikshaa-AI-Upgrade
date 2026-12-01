#include <bits/stdc++.h>
using namespace std;

// The dry run: the sweep over 4 half-open intervals, one line per event.
int main() {
    vector<pair<int, int>> v = {{1, 5}, {2, 4}, {3, 7}, {4, 8}};
    cout << "intervals:";
    for (auto [s, e] : v) cout << " [" << s << "," << e << ")";
    cout << "\n";
    vector<pair<int, int>> ev;
    for (auto [s, e] : v) {
        ev.push_back({s, +1});
        ev.push_back({e, -1});
    }
    sort(ev.begin(), ev.end());  // time first, then -1 before +1
    cout << "sorted events:";
    for (auto [t, d] : ev) cout << " " << t << (d > 0 ? "+" : "-");
    cout << "\n";
    int cur = 0, best = 0;
    for (auto [t, d] : ev) {
        cur += d;
        best = max(best, cur);
        cout << "at " << t << (d > 0 ? " start" : " end") << ": count " << cur << ", best " << best << "\n";
    }
    cout << "answer: " << best << "\n";
}
