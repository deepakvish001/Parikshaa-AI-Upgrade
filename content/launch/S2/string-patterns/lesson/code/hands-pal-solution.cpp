#include <bits/stdc++.h>
using namespace std;

bool isPalindrome(const string& s) {
    int i = 0, j = (int)s.size() - 1;
    while (i < j) {
        if (s[i] != s[j]) return false;
        i++;
        j--;
    }
    return true;
}

int main() {
    string w;
    int count = 0;
    while (cin >> w)
        if (isPalindrome(w)) count++;
    cout << count << '\n';
    return 0;
}
