#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    // After k steps of insertion sort, the first k + 1 sheets are in sorted order and the
    // sheets after them have not been touched. So sort only that prefix.
    vector<int> pre(a.begin(), a.begin() + k + 1);
    vector<int> res;
    sort(pre.begin(), pre.end());  // viz: sorted
    for (int x : pre) {
        res.push_back(x);  // viz: put
    }
    for (int i = k + 1; i < n; i++) {
        res.push_back(a[i]);  // viz: keep
    }
    for (int i = 0; i < n; i++) cout << res[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
