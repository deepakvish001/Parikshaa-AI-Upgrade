#include <bits/stdc++.h>
using namespace std;

static bool mirrorPart(const string& s, int a, int b) {
    while (a < b) {
        if (s[a] != s[b]) return false;
        a++;
        b--;
    }
    return true;
}

int cardToRemove(const string& s) {
    int i = 0, j = (int)s.size() - 1;
    while (i < j && s[i] == s[j]) {
        i++, j--;  // viz: match
    }
    if (i >= j) return 0;
    if (s[i + 1] == s[j]) return mirrorPart(s, i + 1, j) ? i + 1 : -1;
    if (mirrorPart(s, i, j - 1)) return j + 1;
    return -1;
}

int main() {
    string s;
    cin >> s;
    cout << cardToRemove(s) << '\n';
    return 0;
}
