#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, p;
    cin >> n >> p;
    vector<int> h(n);
    for (auto& x : h) cin >> x;
    sort(h.begin(), h.end());
    // Slow idea: try x = 0, 1, 2, ... with the right greedy check and print the first x that works.
    // Correct, but the answer can be close to 10^9, and every try is a pass over n altitudes.
    for (long long x = 0;; x++) {
        int cnt = 0;
        int i = 0;
        while (i + 1 < n && cnt < p) {
            if (h[i + 1] - h[i] <= x) {
                cnt++;
                i += 2;
            } else {
                i++;
            }
        }
        if (cnt >= p) {
            cout << x << '\n';
            return 0;
        }
    }
}
