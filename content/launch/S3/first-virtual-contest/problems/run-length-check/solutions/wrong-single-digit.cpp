#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string s, c;
        cin >> s >> c;
        int n = s.size();
        string code;
        int i = 0;
        while (i < n) {
            int j = i;
            while (j < n && s[j] == s[i]) j++;
            code += s[i];
            code += char('0' + (j - i));   // BUG: 1 character per count, fine only up to 9
            i = j;
        }
        out += (code == c) ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
