#include <bits/stdc++.h>
using namespace std;

using Spans = vector<pair<int, int>>;

// two sorted lists into one list of separate, not touching gaps
static Spans join(const Spans& old, const vector<int>& wet) {
    Spans out;
    size_t i = 0, j = 0;
    while (i < old.size() || j < wet.size()) {
        pair<int, int> now;
        if (j == wet.size() || (i < old.size() && old[i].first <= wet[j])) now = old[i++];
        else now = {wet[j], wet[j]}, j++;
        if (!out.empty() && now.first <= out.back().second) out.back().second = max(out.back().second, now.second);
        else out.push_back(now);
    }
    return out;
}

// jets[i] lists the hit levels of one minute in increasing order. Return the fewest hauls, or -1.
int fewestHauls(int m, int start, const vector<vector<int>>& jets) {
    Spans gaps, spans;
    if (start > 1) gaps.push_back({1, start - 1});
    if (start < m) gaps.push_back({start + 1, m});
    int hauls = 0;
    auto full = [&](const Spans& s) {
        long long covered = 0;
        for (auto [a, b] : s) covered += b - a + 1;
        return covered == m;
    };
    for (const vector<int>& wet : jets) {
        spans.clear();
        for (auto [a, b] : gaps) {
            if (a > 1) a++;
            if (b < m) b--;
            if (a <= b) spans.push_back({a, b});
        }
        spans = join(spans, wet);
        if (full(spans)) {
            hauls++;
            spans = join({}, wet);
            if (full(spans)) return -1;
        }
        gaps = spans;  // viz: minute
    }
    return hauls;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, t, start;
    cin >> m >> t >> start;
    vector<vector<int>> jets(t);
    for (auto& wet : jets) {
        int c;
        cin >> c;
        wet.resize(c);
        for (int& x : wet) cin >> x;
    }
    cout << fewestHauls(m, start, jets) << '\n';
    return 0;
}
