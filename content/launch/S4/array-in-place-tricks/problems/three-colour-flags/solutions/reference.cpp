#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    // 0-based indexes: a[0..low-1] are 0s, a[low..mid-1] are 1s, a[high+1..n-1] are 2s,
    // and a[mid..high] is not looked at yet.
    int low = 0, mid = 0, high = n - 1;
    long long swaps = 0;  // only swaps that change the row: the 2 flags have different colours
    while (mid <= high) {
        if (a[mid] == 0) {
            if (a[low] != a[mid]) {
                std::swap(a[low], a[mid]);
                swaps++;
            }
            low++;
            mid++;  // viz: zero
        } else if (a[mid] == 1) {
            mid++;  // viz: one
        } else {
            if (a[mid] != a[high]) {
                std::swap(a[mid], a[high]);
                swaps++;
            }
            high--;  // viz: two
            // mid stays: the flag that came from high has not been looked at yet
        }
    }
    string out;
    out.reserve(2 * n + 16);
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += char('0' + a[i]);
    }
    out += '\n';
    cout << out << swaps << "\n";
    return 0;
}
