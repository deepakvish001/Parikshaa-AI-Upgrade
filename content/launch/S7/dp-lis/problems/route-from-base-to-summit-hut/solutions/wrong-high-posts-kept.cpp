#include <bits/stdc++.h>
using namespace std;

// The post numbers of the halts, or an empty list when there is no route.
vector<int> bestRoute(int n, const vector<int>& h) {
    if (n > 1 && h[0] >= h[n - 1]) return {};
    vector<int> reach(n, 0), ends = {-h[n - 1]};
    reach[n - 1] = 1;
    for (int i = n - 2; i >= 0; i--) {
        if (h[i] > h[n - 1] + 1000000000) continue;
        int k = lower_bound(ends.begin(), ends.end(), -h[i]) - ends.begin();
        if (k == (int)ends.size()) ends.push_back(-h[i]);
        else ends[k] = -h[i];
        reach[i] = k + 1;  // viz: reach
    }
    vector<int> route = {1};
    int need = reach[0] - 1, last = h[0];
    for (int i = 1; i < n; i++) {
        if (reach[i] == need && h[i] > last) {
            route.push_back(i + 1);  // viz: halt
            need--;
            last = h[i];
        }
    }
    return route;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    vector<int> route = bestRoute(n, h);
    if (route.empty()) {
        cout << -1 << '\n';
    } else {
        cout << route.size() << '\n';
        for (int p : route) cout << p << ' ';
        cout << '\n';
    }
    return 0;
}
