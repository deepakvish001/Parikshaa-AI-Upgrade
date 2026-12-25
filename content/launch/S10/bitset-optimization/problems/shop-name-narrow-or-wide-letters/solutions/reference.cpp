#include <bits/stdc++.h>
using namespace std;

static bitset<1000001> reach;

int bestWidth(int g, const vector<int>& a, const vector<int>& b) {
    int base = 0;
    reach.reset();
    reach[0] = 1;
    for (size_t i = 0; i < a.size(); i++) {
        base += min(a[i], b[i]);
        reach |= reach << abs(a[i] - b[i]);  // viz: letter
    }
    int want = g - base;
    if (want <= 0) return base;
    for (int d = 0;; d++) {
        if (want - d >= 0 && want - d <= 1000000 && reach[want - d]) return base + want - d;
        if (want + d <= 1000000 && reach[want + d]) return base + want + d;
    }
}

int main() {
    int n, g;
    cin >> n >> g;
    vector<int> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    cout << bestWidth(g, a, b) << '\n';
    return 0;
}
