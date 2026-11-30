#include <bits/stdc++.h>
using namespace std;

// Is s[i..j] a palindrome? Pass indices, not substrings.
bool pal(const string& s, int i, int j) {
    if (i >= j) return true;                 // zero or one character left
    if (s[i] != s[j]) return false;
    return pal(s, i + 1, j - 1);
}

int main() {
    string s;
    while (cin >> s)
        cout << s << (pal(s, 0, (int)s.size() - 1) ? " YES" : " NO") << '\n';
    return 0;
}
