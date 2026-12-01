#include <bits/stdc++.h>
using namespace std;

// Mistake: assumes the 2 ends of the first window are its smallest and largest values, so it
// grows the window with min(a[l], a[r]) and max(a[l], a[r]) instead of scanning the inside.
// A smaller or larger value in the middle of the window is missed.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    int l = 0;
    while (l + 1 < n && a[l] <= a[l + 1]) l++;
    if (l == n - 1) {
        cout << "0 0\n";
        return 0;
    }
    int r = n - 1;
    while (a[r - 1] <= a[r]) r--;
    int lo = min(a[l], a[r]), hi = max(a[l], a[r]);
    while (l > 0 && a[l - 1] > lo) l--;
    while (r < n - 1 && a[r + 1] < hi) r++;
    cout << l + 1 << " " << r + 1 << "\n";
    return 0;
}
