#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> all;        // every OR found, each one at least once
    vector<int> cur, nxt;   // the different ORs of the stretches that end at day r, smallest first
    for (int r = 0; r < n; r++) {
        int v = a[r];
        nxt.clear();
        nxt.push_back(v);   // the stretch of day r alone
        all.push_back(v);
        for (int x : cur) {
            int y = x | v;   // a stretch that ended at day r - 1, now 1 day longer
            if (y == nxt.back()) continue;
            nxt.push_back(y);
            if (y != x) all.push_back(y);   // y == x is already in all from day r - 1
        }
        swap(cur, nxt);   // viz: end
    }
    sort(all.begin(), all.end());
    long long different = unique(all.begin(), all.end()) - all.begin();
    cout << different << '\n';
    return 0;
}
