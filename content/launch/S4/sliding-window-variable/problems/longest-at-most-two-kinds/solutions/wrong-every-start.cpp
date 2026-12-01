#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: from every start tree it walks right, remembering at most 2 types,
// until a 3rd type appears. When the row has only 2 types, every walk goes to the end: about
// n^2 / 2 = 2 * 10^10 steps for n = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n);
    for (auto& x : t) cin >> x;
    int best = 0;
    for (int l = 0; l < n; l++) {
        int a = t[l], b = -1;
        for (int r = l; r < n; r++) {
            if (t[r] != a && t[r] != b) {
                if (b == -1) b = t[r];
                else break;
            }
            if (r - l + 1 > best) best = r - l + 1;
        }
    }
    cout << best << "\n";
    return 0;
}
