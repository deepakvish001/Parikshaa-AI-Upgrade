#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int q;
    cin >> s >> q;
    int n = s.size();
    // pre[i] = how many of the pairs (1, 2), ..., (i, i + 1) have the same letter. pre[0] = 0.
    // s is 0-based, so the pair (i, i + 1) of students is s[i - 1], s[i].
    vector<int> pre(n, 0);
    for (int i = 1; i < n; i++) {
        int same = (s[i - 1] == s[i]) ? 1 : 0;
        pre[i] = pre[i - 1] + same;  // viz: build
    }
    string out;
    for (int k = 0; k < q; k++) {
        int l, r;
        cin >> l >> r;
        // Pairs inside l..r have their left student in l..r - 1.
        int ans = pre[r - 1] - pre[l - 1];  // viz: query
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
