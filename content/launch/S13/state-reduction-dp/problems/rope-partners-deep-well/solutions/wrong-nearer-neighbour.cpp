#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, q;
    cin >> n >> q;
    vector<int> depth(n + 1), order(n), place(n + 1);
    for (int i = 1; i <= n; i++) cin >> depth[i];
    iota(order.begin(), order.end(), 1);
    stable_sort(order.begin(), order.end(), [&](int i, int j) { return depth[i] < depth[j]; });
    int half = n / 2;
    long long base = 0;
    vector<long long> gap(half + 1, LLONG_MAX);
    for (int i = 0; i < n; i++) {
        place[order[i]] = i / 2;
        if (i % 2) base += depth[order[i]];
        if (i % 2 && i + 1 < n) gap[i / 2 + 1] = depth[order[i + 1]] - depth[order[i]];
    }
    set<int> broken;
    while (q--) {
        int x, y;
        cin >> x >> y;
        if (place[x] == place[y] && !broken.insert(place[x]).second) broken.erase(place[x]);
        if (half == 1) {
            cout << (broken.empty() ? base : -1) << '\n';
            continue;
        }
        long long extra = 0;
        int taken = 0;
        for (int t : broken) {
            if (taken == t && t > 0) continue;
            if (gap[t] <= gap[t + 1]) extra += gap[t], taken = t;
            else extra += gap[t + 1], taken = t + 1;
        }
        cout << base + extra << '\n';
    }
}
