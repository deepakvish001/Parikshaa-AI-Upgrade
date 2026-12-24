#include <bits/stdc++.h>
using namespace std;

// a[0..n-1] are the tokens in arrival order. Return the total steps.
long long totalWalk(int n, const vector<int>& a) {
    vector<int> order(n), rank(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return a[x] < a[y]; });
    for (int r = 0; r < n; r++) rank[order[r]] = r;
    vector<int> before(n), after(n), low(n), high(n);
    for (int r = 0; r < n; r++) { before[r] = r - 1; after[r] = r + 1; }
    for (int i = n - 1; i >= 0; i--) {
        int r = rank[i];
        low[i] = before[r];
        high[i] = after[r];
        if (low[i] >= 0) after[low[i]] = high[i];
        if (high[i] < n) before[high[i]] = low[i];
    }
    int size = 1;
    while (size < n) size *= 2;
    int far = n + 1;
    vector<int> seg(2 * size, far), depth(n, 0);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int r = rank[i];
        int above = max(low[i] >= 0 ? depth[low[i]] : 0, high[i] < n ? depth[high[i]] : 0);
        depth[r] = above + 1;
        for (int node = size + r; node && seg[node] > depth[r]; node /= 2) seg[node] = depth[r];
        if (i == 0) continue;
        int last = rank[i - 1];
        int top = far;
        for (int left = size + min(r, last), right = size + max(r, last) + 1; left < right; left /= 2, right /= 2) {
            if (left & 1) top = min(top, seg[left++]);
            if (right & 1) top = min(top, seg[--right]);
        }
        total += depth[r] + depth[last] - 2 * top;  // viz: walk
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << totalWalk(n, a) << '\n';
    return 0;
}
