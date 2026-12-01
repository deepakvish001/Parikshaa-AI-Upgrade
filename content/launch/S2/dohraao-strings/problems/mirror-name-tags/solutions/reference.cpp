#include <bits/stdc++.h>
using namespace std;

bool good[26];  // good[i] is true when letter 'A' + i looks the same in a mirror

bool isPalindrome(const string& w) {
    int i = 0, j = (int)w.size() - 1;
    while (i < j) {
        if (w[i] != w[j]) return false;
        i++;
        j--;
    }
    return true;
}

bool allMirrorLetters(const string& w) {
    for (char c : w)
        if (!good[c - 'A']) return false;
    return true;
}

string verdict(const string& w) {
    if (!isPalindrome(w)) return "NO";
    if (allMirrorLetters(w)) return "MIRROR";
    return "PALINDROME";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    for (char c : string("AHIMOTUVWXY")) good[c - 'A'] = true;
    int t;
    cin >> t;
    string out;
    while (t--) {
        string w;
        cin >> w;
        string answer = verdict(w);
        out += answer;  // viz: tag
        out += '\n';
    }
    cout << out;
    return 0;
}
