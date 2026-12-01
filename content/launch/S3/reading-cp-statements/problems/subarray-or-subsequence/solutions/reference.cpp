#include <bits/stdc++.h>
using namespace std;

// The sum of n is at most 5000, so checking every start of a block costs at most
// (n - m + 1) * m <= 6.25 * 10^6 comparisons: the simple double loop is what the limits allow.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int tc = 0; tc < t; tc++) {
        int n, m;
        cin >> n >> m;
        vector<int> a(n), b(m);
        for (auto& x : a) cin >> x;
        for (auto& x : b) cin >> x;
        bool isSub = false;
        for (int i = 0; i + m <= n && !isSub; i++) {
            int k = 0;
            while (k < m && a[i + k] == b[k]) k++;
            if (k == m) {
                isSub = true;                                                  // viz: found
            }
        }
        int j = 0;
        if (!isSub) {
            for (int x : a) {
                if (j < m && x == b[j]) {
                    j++;                                                       // viz: take
                }
            }
        }
        string ans = isSub ? "SUBARRAY" : (j == m ? "SUBSEQUENCE" : "NEITHER");
        out += ans + "\n";                                                     // viz: verdict
    }
    cout << out;
    return 0;
}
