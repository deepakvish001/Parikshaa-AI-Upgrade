#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> h(n);   // h[0..n-1]: column 1 is h[0]
    for (auto& x : h) cin >> x;
    int l = 0, r = n - 1;
    long long leftMax = 0;    // tallest column in h[0..l]
    long long rightMax = 0;   // tallest column in h[r..n-1]
    long long water = 0;
    while (l < r) {
        if (h[l] < h[r]) {
            // a wall at least h[r] > h[l] stands on the right, so leftMax decides column l
            leftMax = max(leftMax, h[l]);
            water += leftMax - h[l];   // viz: left
            l++;
        } else {
            // a wall at least h[l] >= h[r] stands on the left, so rightMax decides column r
            rightMax = max(rightMax, h[r]);
            water += rightMax - h[r];   // viz: right
            r--;
        }
    }
    cout << water << '\n';
    return 0;
}
