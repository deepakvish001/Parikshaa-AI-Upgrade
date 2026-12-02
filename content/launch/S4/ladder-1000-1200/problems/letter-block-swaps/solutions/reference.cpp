#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        string s, t;
        cin >> s >> t;
        int cs[26] = {0}, ct[26] = {0};  // fresh counts for every case
        for (char ch : s) cs[ch - 'a']++;
        for (char ch : t) ct[ch - 'a']++;
        // Swaps reorder the tiles freely; a repaint swaps the counts of 2 letters on the board.
        bool same_letters = true;
        for (int i = 0; i < 26; i++)
            if ((cs[i] > 0) != (ct[i] > 0)) same_letters = false;
        vector<int> shape_s, shape_t;
        for (int i = 0; i < 26; i++) {
            if (cs[i] > 0) shape_s.push_back(cs[i]);
            if (ct[i] > 0) shape_t.push_back(ct[i]);
        }
        sort(shape_s.begin(), shape_s.end());
        sort(shape_t.begin(), shape_t.end());
        bool same_counts = (shape_s == shape_t);  // viz: compare
        string ans = (same_letters && same_counts) ? "YES" : "NO";
        cout << ans << "\n";  // viz: verdict
    }
    return 0;
}
