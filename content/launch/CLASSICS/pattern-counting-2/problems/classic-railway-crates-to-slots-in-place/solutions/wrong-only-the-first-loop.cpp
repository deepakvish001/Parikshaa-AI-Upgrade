#include <bits/stdc++.h>
using namespace std;

// The crate in slot i has label v[i] and must go to slot idx[i]. Change v in place.
void rearrange(int n, vector<int>& v, vector<int>& idx) {
    for (int i = 0; i < 1; i++) {
        while (idx[i] != i) {
            int t = idx[i];
            swap(v[i], v[t]);
            swap(idx[i], idx[t]);  // viz: swap
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> v(n), idx(n);
    for (int& x : v) cin >> x;
    for (int& x : idx) cin >> x;
    rearrange(n, v, idx);
    for (int i = 0; i < n; i++) cout << v[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
