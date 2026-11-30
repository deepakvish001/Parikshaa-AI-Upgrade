#include <bits/stdc++.h>
using namespace std;

bool isPalindrome(const string& s) {
    int i = 0, j = (int)s.size() - 1;
    while (i < j) {
        if (s[i] != s[j]) return false;   // one mismatch is enough
        i++;
        j--;
    }
    return true;
}

int main() {
    string s;
    while (cin >> s)
        cout << s << (isPalindrome(s) ? " YES" : " NO") << '\n';
    return 0;
}
