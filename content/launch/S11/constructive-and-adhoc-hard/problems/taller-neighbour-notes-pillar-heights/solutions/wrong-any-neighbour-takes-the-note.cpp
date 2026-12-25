#include <bits/stdc++.h>
using namespace std;

// b[i] is the taller neighbour of pillar i. Return the heights, or an empty vector if no row matches.
vector<int> restoreHeights(const vector<int>& b) {
    int n = b.size();
    vector<int> cap(n, n), count(n + 1, 0), first(n + 1, 0), last(n + 1, 0), heights(n, 0);
    for (int i = 0; i < n; i++) {
        if (i > 0) cap[i] = std::min(cap[i], b[i - 1]);
        if (i + 1 < n) cap[i] = std::min(cap[i], b[i + 1]);
        if (count[b[i]] == 0) first[b[i]] = i;
        last[b[i]] = i;
        count[b[i]]++;
    }
    for (int v = 1; v <= n; v++) {
        if (count[v] == 0) continue;
        if (count[v] > 2 || (count[v] == 2 && last[v] - first[v] != 2)) return {};
        int spot = -1;
        for (int i : {last[v] - 1, first[v] + 1})
            if (i >= 0 && i < n && heights[i] == 0) spot = i;
        if (spot < 0) return {};
        heights[spot] = v;  // viz: must
    }
    vector<vector<int>> byCap(n + 1);
    for (int i = 0; i < n; i++) byCap[cap[i]].push_back(i);
    int value = 1;
    for (int limit = 1; limit <= n; limit++) {
        for (int i : byCap[limit]) {
            if (heights[i] != 0) continue;
            while (count[value] != 0) value++;
            if (value > limit) return {};
            heights[i] = value;  // viz: fill
            value++;
        }
    }
    return heights;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> b(n);
        for (int& x : b) cin >> x;
        vector<int> heights = restoreHeights(b);
        if (heights.empty()) {
            cout << -1 << '\n';
            continue;
        }
        for (int i = 0; i < n; i++) cout << (i ? " " : "") << heights[i];
        cout << '\n';
    }
    return 0;
}
