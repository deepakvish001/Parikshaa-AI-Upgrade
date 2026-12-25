#include <bits/stdc++.h>
using namespace std;

// Return the smallest height of the rotated sorted list.
int lowestFlag(const vector<int>& height) {
    int lo = 0, hi = (int)height.size() - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (height[mid] > height[hi]) lo = mid + 1;  // viz: right
        else if (height[mid] < height[hi]) hi = mid;  // viz: left
        else { lo = mid; break; }
    }
    return height[lo];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> height(n);
    for (int& h : height) cin >> h;
    cout << lowestFlag(height) << '\n';
    return 0;
}
