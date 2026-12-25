#include <bits/stdc++.h>
using namespace std;

// Return {first, last} for each level; positions start from 1.
vector<pair<int, int>> dryPoles(const vector<int>& heights, const vector<int>& levels) {
    int n = heights.size(), low = 0, high = n - 1;
    while (low < high) {
        int mid = (low + high) / 2;
        if (heights[mid] < heights[mid + 1]) low = mid + 1;
        else high = mid;
    }
    int peak = low;
    vector<pair<int, int>> result;
    for (int w : levels) {
        if (heights[peak] <= w) {
            result.push_back({0, 0});
            continue;
        }
        low = 0, high = peak;
        while (low < high) {
            int mid = (low + high) / 2;
            if (heights[mid] > w) high = mid;  // viz: left1
            else low = mid + 1;  // viz: left2
        }
        int first = low;
        low = peak, high = n - 1;
        while (low < high) {
            int mid = (low + high + 1) / 2;
            if (heights[mid] > w) low = mid;  // viz: right1
            else high = mid - 1;  // viz: right2
        }
        result.push_back({first + 1, low + 1});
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
