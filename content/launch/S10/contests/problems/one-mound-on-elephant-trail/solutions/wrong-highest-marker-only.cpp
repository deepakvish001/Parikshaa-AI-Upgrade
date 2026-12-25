#include <bits/stdc++.h>
using namespace std;

// h[0..n-1] are the heights of the markers. Return the smallest total climb.
long long minClimb(int n, const vector<int>& h) {
    long long total = 0, best = 0;
    for (int i = 0; i + 1 < n; i++) total += max(0, h[i + 1] - h[i]);
    int top = max_element(h.begin(), h.end()) - h.begin();
    for (int i = top; i <= top; i++) {
        long long before = 0, after = 0;
        if (i > 0) before += max(0, h[i] - h[i - 1]);
        if (i < n - 1) before += max(0, h[i + 1] - h[i]);
        if (i > 0 && i < n - 1) after = max(0, h[i + 1] - h[i - 1]);
        best = max(best, before - after);  // viz: try
    }
    return total - best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    cout << minClimb(n, h) << '\n';
    return 0;
}
