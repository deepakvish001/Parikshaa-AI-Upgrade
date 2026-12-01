#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    // l = the first step down from the left: the first index with a[l] > a[l + 1].
    int l = 0;
    while (l + 1 < n && a[l] <= a[l + 1]) {
        l++;  // viz: scan-left
    }
    if (l == n - 1) {
        cout << "0 0\n";  // already non-decreasing
        return 0;
    }
    // r = the last step down from the right: the last index with a[r - 1] > a[r].
    int r = n - 1;
    while (a[r - 1] <= a[r]) {
        r--;  // viz: scan-right
    }
    // The smallest and largest values inside decide how far the window must grow.
    int lo = *min_element(a.begin() + l, a.begin() + r + 1);
    int hi = *max_element(a.begin() + l, a.begin() + r + 1);  // viz: range
    while (l > 0 && a[l - 1] > lo) {
        l--;  // viz: left
    }
    while (r < n - 1 && a[r + 1] < hi) {
        r++;  // viz: right
    }
    cout << l + 1 << " " << r + 1 << "\n";
    return 0;
}
