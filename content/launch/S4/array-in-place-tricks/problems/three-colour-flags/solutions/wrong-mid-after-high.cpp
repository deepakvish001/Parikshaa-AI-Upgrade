#include <bits/stdc++.h>
using namespace std;

// Mistake: after swapping a green flag with place high, it also moves mid forward. The flag that
// came from high is never looked at, so a saffron or green flag can be left in the middle.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    int low = 0, mid = 0, high = n - 1;
    long long swaps = 0;
    while (mid <= high) {
        if (a[mid] == 0) {
            if (a[low] != a[mid]) { std::swap(a[low], a[mid]); swaps++; }
            low++;
            mid++;
        } else if (a[mid] == 1) {
            mid++;
        } else {
            if (a[mid] != a[high]) { std::swap(a[mid], a[high]); swaps++; }
            high--;
            mid++;
        }
    }
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? ' ' : '\n');
    cout << swaps << "\n";
    return 0;
}
