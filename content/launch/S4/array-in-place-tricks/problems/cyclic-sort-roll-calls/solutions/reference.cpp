#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Desk i + 1 (index i) must end with roll i + 1, so roll r belongs at index r - 1.
    int swaps = 0;
    int i = 0;
    while (i < n) {
        int r = a[i];
        if (r != i + 1) {
            // Work out the target index first, then swap: the sheet r lands on its own desk for good.
            int j = r - 1;
            swap(a[i], a[j]);
            swaps++;  // viz: swap
        } else {
            // This desk holds its own sheet: Shankar moves on.
            i++;  // viz: next
        }
    }
    string out;
    out.reserve(7 * n + 16);
    for (int k = 0; k < n; k++) {
        if (k) out += ' ';
        out += to_string(a[k]);
    }
    out += '\n';
    out += to_string(swaps);
    out += '\n';
    cout << out;
    return 0;
}
