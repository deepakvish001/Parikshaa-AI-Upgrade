#include <bits/stdc++.h>
using namespace std;

// Sorts the shelf with the one-pass three-colour (Dutch flag) partition and counts every swap
// that really exchanges 2 different jars. The partition sorts correctly, but it does not look
// for the best swaps: it sends a 3 to the back even when that spot holds a jar that will have
// to move again, so it usually makes more swaps than the minimum.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int lo = 0, mid = 0, hi = n - 1;
    long long swaps = 0;
    while (mid <= hi) {
        if (a[mid] == 1) {
            if (a[lo] != a[mid]) swaps++;
            swap(a[lo], a[mid]);
            lo++;
            mid++;
        } else if (a[mid] == 2) {
            mid++;
        } else {
            if (a[hi] != a[mid]) swaps++;
            swap(a[hi], a[mid]);
            hi--;
        }
    }
    cout << swaps << "\n";
    return 0;
}
