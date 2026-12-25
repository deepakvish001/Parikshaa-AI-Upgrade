#include <bits/stdc++.h>
using namespace std;

// left[u], right[u] are the racks under u (0 = none). Return the tops in order.
vector<int> chartTops(int n, const vector<int>& left, const vector<int>& right, const vector<int>& gone) {
    vector<char> removed(n + 1, 0), loose(n + 1, 0);
    for (int rack : gone) removed[rack] = 1;
    vector<int> tops, stack = {1};
    loose[1] = 1;
    while (!stack.empty()) {
        int u = stack.back();
        stack.pop_back();
        if (loose[u] && !removed[u]) tops.push_back(u);  // viz: rack
        for (int v : {right[u], left[u]}) {
            if (v) {
                loose[v] = removed[u];
                stack.push_back(v);
            }
        }
    }
    return tops;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> left[i] >> right[i];
    int k;
    cin >> k;
    vector<int> gone(k);
    for (int& x : gone) cin >> x;
    vector<int> tops = chartTops(n, left, right, gone);
    cout << tops.size() << '\n';
    for (size_t i = 0; i < tops.size(); i++) cout << (i ? " " : "") << tops[i];
    if (!tops.empty()) cout << '\n';
    return 0;
}
