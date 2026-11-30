#include <bits/stdc++.h>
using namespace std;

// Wrong: starts one box too early, at n - k - 1. It prints one visitor too many at the front
// and drops the very last visitor; when k = n it even reads a[-1], which is outside the array.
vector<int> lastK(const vector<int>& a, int k) {
    int n = a.size();
    vector<int> r(k);
    for (int j = 0; j < k; j++) {
        r[j] = a[n - k - 1 + j];
    }
    return r;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> r = lastK(a, k);
    for (int j = 0; j < k; j++) {
        if (j > 0) cout << ' ';
        cout << r[j];
    }
    cout << '\n';
    return 0;
}
