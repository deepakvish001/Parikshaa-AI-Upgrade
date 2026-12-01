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
            // Find the end j of the run that starts at i: s[i..j-1] are equal letters.
            int j = i;
            while (j < n && s[j] == s[i]) j++;
            code += s[i];
            code += to_string(j - i);                                          // viz: group
            i = j;
        }
        // The right code is unique, so the clerk's code is right only if it is the same string.
        out += (code == c) ? "YES\n" : "NO\n";                                 // viz: answer
    }
    cout << out;
    return 0;
}
