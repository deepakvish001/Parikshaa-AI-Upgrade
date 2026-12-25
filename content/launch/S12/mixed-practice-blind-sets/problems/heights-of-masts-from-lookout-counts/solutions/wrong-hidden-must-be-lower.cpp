#include <bits/stdc++.h>
using namespace std;

// v[0..n-1] are the reports from left to right. Return n heights, or an empty vector if impossible.
vector<int> mastHeights(int n, const vector<int>& v) {
    if (v[n - 1] != 0) return {};
    for (int i = 0; i + 1 < n; i++)
        if (v[i] < 1 || v[i] > v[i + 1] + 1) return {};
    vector<int> height(n, 1), pile;
    for (int i = n - 1; i > 0; i--) {
        int hidden = (int)pile.size() + 1 - v[i - 1];
        while (hidden-- > 0) {
            int low = height[pile.back()];
            pile.pop_back();
            height[i] = max(height[i], low + 1);
            if (!pile.empty()) height[pile.back()] = max(height[pile.back()], low + 1);
        }
        pile.push_back(i);  // viz: push
    }
    while (!pile.empty()) {
        int low = height[pile.back()];
        pile.pop_back();
        if (!pile.empty()) height[pile.back()] = max(height[pile.back()], low + 1);
    }
    return height;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    vector<int> height = mastHeights(n, v);
    if (height.empty()) cout << -1;
    for (size_t i = 0; i < height.size(); i++) cout << (i ? " " : "") << height[i];
    cout << '\n';
    return 0;
}
