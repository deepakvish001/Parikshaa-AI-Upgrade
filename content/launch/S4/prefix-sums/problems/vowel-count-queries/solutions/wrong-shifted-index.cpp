#include <bits/stdc++.h>
using namespace std;

// Bug: pre is 1-based but the string is 0-based. pre[i] adds s[i] instead of s[i - 1], so
// every prefix is shifted by one letter: it skips s[0] and reads s[n], the '\0' after the end.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    string s;
    cin >> s;
    vector<int> pre(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        char c = s[i];
        bool vowel = (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u');
        pre[i] = pre[i - 1] + (vowel ? 1 : 0);
    }
    string out;
    for (int k = 0; k < q; k++) {
        int l, r;
        cin >> l >> r;
        out += to_string(pre[r] - pre[l - 1]);
        out += '\n';
    }
    cout << out;
    return 0;
}
