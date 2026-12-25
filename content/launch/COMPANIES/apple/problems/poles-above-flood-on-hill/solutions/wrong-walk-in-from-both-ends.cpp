#include <bits/stdc++.h>
using namespace std;

// Walk in from each end to the first dry pole, for every level.
vector<pair<int, int>> dryPoles(const vector<int>& heights, const vector<int>& levels) {
    int n = heights.size();
    vector<pair<int, int>> result;
    for (int w : levels) {
        int first = 0;
        while (first < n && heights[first] <= w) first++;
        if (first == n) {
            result.push_back({0, 0});
            continue;
        }
        int last = n - 1;
        while (heights[last] <= w) last--;
        result.push_back({first + 1, last + 1});
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> heights(n), levels(q);
    for (int& x : heights) cin >> x;
    for (int& x : levels) cin >> x;
    for (auto& [first, last] : dryPoles(heights, levels)) cout << first << ' ' << last << '\n';
    return 0;
}
