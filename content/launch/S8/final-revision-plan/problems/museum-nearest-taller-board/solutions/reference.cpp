#include <bits/stdc++.h>
using namespace std;

// Return the 1-based number of the closest strictly taller board for every board, or -1.
vector<int> closestTaller(const vector<int>& heights) {
    int n = heights.size();
    vector<int> left(n, -1), answer(n, -1), stack;
    for (int i = 0; i < n; i++) {
        while (!stack.empty() && heights[stack.back()] <= heights[i]) stack.pop_back();
        if (!stack.empty()) left[i] = stack.back();
        stack.push_back(i);  // viz: left
    }
    stack.clear();
    for (int i = n - 1; i >= 0; i--) {
        while (!stack.empty() && heights[stack.back()] <= heights[i]) stack.pop_back();
        int right = stack.empty() ? -1 : stack.back();
        if (left[i] >= 0 && (right < 0 || i - left[i] <= right - i)) answer[i] = left[i] + 1;
        else if (right >= 0) answer[i] = right + 1;
        stack.push_back(i);  // viz: right
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> heights(n);
    for (int& h : heights) cin >> h;
    for (int board : closestTaller(heights)) cout << board << ' ';
    cout << '\n';
    return 0;
}
