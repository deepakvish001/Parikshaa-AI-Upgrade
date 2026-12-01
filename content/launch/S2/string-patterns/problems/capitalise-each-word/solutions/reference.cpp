#include <bits/stdc++.h>
using namespace std;

// A letter starts a word when it is at index 0 or right after a space.
string capitaliseWords(const string& line) {
    string s = line;
    for (int i = 0; i < (int)s.size(); i++) {
        if (i == 0 || s[i - 1] == ' ') {
            s[i] = toupper(s[i]);  // viz: up
        }
    }
    return s;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    cout << capitaliseWords(line) << '\n';
    return 0;
}
