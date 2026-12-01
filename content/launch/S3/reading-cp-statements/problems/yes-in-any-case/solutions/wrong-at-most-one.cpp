#include <bits/stdc++.h>
using namespace std;

// Bug: reads "exactly 1 extra stroke" as "at most 1". A recording of even length
// that is already a word written twice (like abab) gets YES, but exactly 1 letter
// must be deleted, and then the length is odd: the answer is NO.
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
        if (n % 2 == 0) {
            ans = s.substr(0, n / 2) == s.substr(n / 2);
        } else if (n >= 3) {
            int m = n / 2;
            ans = one_off(s, 0, m, m) || one_off(s, m + 1, 0, m);
        }
        out += ans ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
