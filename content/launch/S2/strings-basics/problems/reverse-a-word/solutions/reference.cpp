#include <bits/stdc++.h>
using namespace std;

// Walk from the last index n - 1 down to index 0 and add each character to a new string.
string reverseWord(const string& s) {
    int n = (int)s.size();
    string r;
    for (int i = n - 1; i >= 0; i--) {
        r += s[i];  // viz: take
    }
    return r;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string s;
        cin >> s;
        string answer = reverseWord(s);
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
