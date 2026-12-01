#include <bits/stdc++.h>
using namespace std;

// True if deleting exactly 1 letter of s[lb, lb + len] gives s[wb, wb + len).
// Walk to the first difference; that letter of the longer part is the one to delete.
bool one_off(const string& s, int wb, int lb, int len) {
    int i = 0;
    while (i < len && s[wb + i] == s[lb + i]) i++;
    for (int k = i; k < len; k++)
        if (s[wb + k] != s[lb + k + 1]) return false;
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        string s;
        cin >> n >> s;
        bool ans = false;
        // After exactly 1 deletion the length is n - 1 = 2m with m >= 1: n odd, n >= 3.
        if (n % 2 == 1 && n >= 3) {
            int m = n / 2;
            bool left_ok = one_off(s, 0, m, m);                                // viz: keep-left
            bool right_ok = one_off(s, m + 1, 0, m);                           // viz: keep-right
            ans = left_ok || right_ok;
        }
        out += ans ? "YES\n" : "NO\n";                                         // viz: answer
    }
    cout << out;
    return 0;
}
