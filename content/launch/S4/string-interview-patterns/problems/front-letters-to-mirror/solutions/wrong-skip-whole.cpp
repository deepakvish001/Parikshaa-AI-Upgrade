#include <bits/stdc++.h>
using namespace std;

bool mirrorPrefix(const string& s, int len) {
    int a = 0, b = len - 1;
    while (a < b && s[a] == s[b]) { a++; b--; }
    return a >= b;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    // Bug: starts at L = n - 1, assuming "something must be added", so a name that is already a mirror
    // gets extra letters instead of 0.
    int p = 1;
    for (int L = n - 1; L >= 1; L--) {
        if (mirrorPrefix(s, L)) { p = L; break; }
    }
    string front(s.rbegin(), s.rbegin() + (n - p));
    cout << n - p << '\n' << front << s << '\n';
    return 0;
}
