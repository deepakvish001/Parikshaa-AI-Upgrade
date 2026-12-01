#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every column it scans the whole row to the left and to the right to
// find the tallest walls. That is about n^2 = 4 * 10^10 steps for 2 * 10^5 columns.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    long long water = 0;
    for (int i = 0; i < n; i++) {
        long long leftMax = 0, rightMax = 0;
        for (int j = 0; j <= i; j++) leftMax = max(leftMax, h[j]);
        for (int j = i; j < n; j++) rightMax = max(rightMax, h[j]);
        water += min(leftMax, rightMax) - h[i];
    }
    cout << water << '\n';
    return 0;
}
