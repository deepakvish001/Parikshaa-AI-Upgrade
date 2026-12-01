#include <bits/stdc++.h>
using namespace std;

// Among a[0], a[1], a[2] at most 1 is the odd one, so 2 of them hold the common weight.
// Then the answer is the 1 position whose weight differs from it.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int tc = 0; tc < t; tc++) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (auto &x : a) cin >> x;
        int common = (a[0] == a[1] || a[0] == a[2]) ? a[0] : a[1];            // viz: common
        for (int i = 0; i < n; i++) {
            if (a[i] != common) {
                out += to_string(i + 1) + "\n";                                // viz: found
                break;
            }
        }
    }
    cout << out;
    return 0;
}
