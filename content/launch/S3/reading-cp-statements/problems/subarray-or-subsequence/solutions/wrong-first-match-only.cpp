#include <bits/stdc++.h>
using namespace std;

// Bug: looks for the block only where b_1 first appears in a. If that copy of b_1 is
// followed by the wrong codes, it gives up, even when a later copy starts the block:
// for a = 3 1 3 3 4 and b = 3 4 it tries only position 1 and prints SUBSEQUENCE.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, m;
        cin >> n >> m;
        vector<int> a(n), b(m);
        for (auto& x : a) cin >> x;
        for (auto& x : b) cin >> x;
        bool isSub = false;
        int first = find(a.begin(), a.end(), b[0]) - a.begin();
        if (first + m <= n) {
            int k = 0;
            while (k < m && a[first + k] == b[k]) k++;
            isSub = (k == m);
        }
        int j = 0;
        for (int x : a)
            if (j < m && x == b[j]) j++;
        out += isSub ? "SUBARRAY\n" : (j == m ? "SUBSEQUENCE\n" : "NEITHER\n");
    }
    cout << out;
    return 0;
}
