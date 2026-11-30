#include <bits/stdc++.h>
using namespace std;

// A small letter moves up by the same gap as 'a' to 'A'; anything else stays.
char toUpper(char ch) {
    if (ch >= 'a' && ch <= 'z') return (char)(ch - 'a' + 'A');
    return ch;
}

// A word starts at a letter that is at index 0 or has a space just before it.
string initialsOf(const string& name) {
    string r;
    int n = (int)name.size();
    for (int i = 0; i < n; i++) {
        if (name[i] != ' ' && (i == 0 || name[i - 1] == ' ')) {
            char ch = toUpper(name[i]);
            if (!r.empty()) r += '.';
            r += ch;  // viz: initial
        }
    }
    return r;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string name;
    getline(cin, name);  // finish the line that held t
    string out;
    while (t--) {
        getline(cin, name);
        string answer = initialsOf(name);
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
