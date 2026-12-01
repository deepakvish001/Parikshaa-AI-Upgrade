#include <bits/stdc++.h>
using namespace std;

// Bug: for each column it takes the tallest column strictly to its left and strictly to its right
// and adds min(left, right) - h[i] without clamping at 0. Above the outer walls (nothing on 1 side,
// so that side counts as 0) and above every column taller than both sides, it adds negative water.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    vector<long long> leftBest(n, 0), rightBest(n, 0);
    for (int i = 1; i < n; i++) leftBest[i] = max(leftBest[i - 1], h[i - 1]);
    for (int i = n - 2; i >= 0; i--) rightBest[i] = max(rightBest[i + 1], h[i + 1]);
    long long water = 0;
    for (int i = 0; i < n; i++) water += min(leftBest[i], rightBest[i]) - h[i];
    cout << water << '\n';
    return 0;
}
