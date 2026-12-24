#include <bits/stdc++.h>
using namespace std;

string fixTag(const string& s, const string& t) {
    size_t n = s.size(), m = t.size(), i = 0;
    while (i < n && i < m && s[i] == t[i]) {
        i++;  // viz: agree
    }
    if (s == t) return "SAME";
    if (n == m && s.substr(i + 1) == t.substr(i + 1)) return "CHANGE";
    if (n + 1 == m && s.substr(i) == t.substr(i + 1)) return "ADD";
    if (n == m + 1 && s.substr(i + 1) == t.substr(i)) return "REMOVE";
    return "NO";
}

int main() {
    string s, t;
    cin >> s >> t;
    cout << fixTag(s, t) << '\n';
    return 0;
}
