#include <bits/stdc++.h>
using namespace std;

// The flooded track is kept in an ordered map start -> end of disjoint stretches. Stretches
// that touch are always joined, so no two kept stretches overlap or touch.
// After each report, returns {number of stretches, total flooded length}.
vector<pair<int, long long>> floodReports(const vector<pair<int, int>>& reports) {
    map<int, int> blocks;
    long long total = 0;
    vector<pair<int, long long>> res;
    for (size_t k = 0; k < reports.size(); k++) {
        int l = reports[k].first, r = reports[k].second;
        // The new report joins every stretch with start <= r and end >= l: walk left from
        // the first stretch that starts after r.
        auto it = blocks.upper_bound(r);
        while (it != blocks.begin()) {
            auto p = prev(it);
            if (p->second < l) break;  // ends before l: no overlap, no touch
            l = std::min(l, p->first);
            r = std::max(r, p->second);
            total -= p->second - p->first;
            it = blocks.erase(p);
        }
        blocks[l] = r;
        total += r - l;
        int count = blocks.size();
        res.push_back({count, total});  // viz: report
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> reports(n);
    for (auto& p : reports) cin >> p.first >> p.second;
    string out;
    for (auto& [c, t] : floodReports(reports)) {
        out += to_string(c);
        out += ' ';
        out += to_string(t);
        out += '\n';
    }
    cout << out;
    return 0;
}
