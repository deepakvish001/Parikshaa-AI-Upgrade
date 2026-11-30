#include <bits/stdc++.h>
using namespace std;

// Bug: compares only the sorted lists of letter counts. "aab" and "bxx" both have the counts
// {1, 2}, so it says YES, but the positions of the repeats differ and no letter rule works.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out, s, t;
    for (int j = 0; j < q; j++) {
        cin >> s >> t;
        unordered_map<char, int> cs, ct;
        for (char c : s) cs[c]++;
        for (char c : t) ct[c]++;
        vector<int> fs, ft;
        for (auto& [c, k] : cs) fs.push_back(k);
        for (auto& [c, k] : ct) ft.push_back(k);
        sort(fs.begin(), fs.end());
        sort(ft.begin(), ft.end());
        out += fs == ft ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
