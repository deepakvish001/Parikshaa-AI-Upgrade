#include <bits/stdc++.h>
using namespace std;

int goodStretches(int n, int k, int w, int s, const vector<int>& a) {
    int total = 0, wet = 0, good = 0;
    for (int i = 0; i < n; i++) {
        total += a[i];  // viz: day
        wet += a[i] > 0;
        if (i >= k) {
            total -= a[i - k];
            wet -= a[i - k] > 0;
        }
        if (i >= k - 1 && wet >= w && total <= s) good++;
    }
    return good;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, w, s;
    cin >> n >> k >> w >> s;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << goodStretches(n, k, w, s, a) << '\n';
    return 0;
}
