#include <bits/stdc++.h>
using namespace std;

// Largest rectangle under bars of width 1. When a bar is popped, it is the lowest bar of its
// best rectangle: the right edge is just before j, the left edge is just after the new top.
long long largestInHistogram(const vector<int>& height, vector<int>& st) {
    int m = height.size();
    st.clear();  // indices; heights rise from bottom to top
    long long best = 0;
    for (int j = 0; j <= m; j++) {
        int cur = (j < m) ? height[j] : 0;  // j == m is a bar of height 0: it pops everything
        while (!st.empty() && height[st.back()] >= cur) {
            int top = st.back();
            st.pop_back();
            int left = st.empty() ? -1 : st.back();
            long long area = 1LL * height[top] * (j - left - 1);  // viz: measure
            if (area > best) best = area;
        }
        st.push_back(j);
    }
    return best;
}

long long largestFreeRectangle(const vector<string>& grid) {
    int m = grid[0].size();
    // height[c] = how many free tiles stand in an unbroken run in column c, ending at this row.
    vector<int> height(m, 0), st;
    st.reserve(m + 1);
    long long best = 0;
    for (const string& row : grid) {
        for (int c = 0; c < m; c++) {
            if (row[c] == '.') height[c]++;
            else height[c] = 0;  // a blocked tile breaks the run
        }
        best = max(best, largestInHistogram(height, st));
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> grid(n);
    for (auto& row : grid) cin >> row;
    cout << largestFreeRectangle(grid) << '\n';
    return 0;
}
