#include <bits/stdc++.h>
using namespace std;

// height[i] is the height of stone i + 1. Return the number (from 1) of any lookout stone.
int peakStone(int n, const vector<int>& height) {
    int low = 0, high = n - 1;
    while (low < high) {
        int mid = (low + high) / 2;  // viz: probe
        if (height[mid] < height[mid + 1]) low = mid + 1;
        else high = mid;
    }
    return low + 1;  // viz: done
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> height(n);
    for (int& x : height) cin >> x;
    cout << peakStone(n, height) << '\n';
    return 0;
}
