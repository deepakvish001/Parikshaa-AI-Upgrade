#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    string s;
    cin >> s;
    // pre[i] = number of vowels among the first i letters. pre[0] = 0: no letters yet.
    vector<int> pre(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        char c = s[i - 1];   // the string is 0-based, so letter number i is s[i - 1]
        bool vowel = (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u');
        pre[i] = pre[i - 1] + (vowel ? 1 : 0);   // viz: build
    }
    string out;
    for (int k = 0; k < q; k++) {
        int l, r;
        cin >> l >> r;
        int ans = pre[r] - pre[l - 1];
        out += to_string(ans);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
