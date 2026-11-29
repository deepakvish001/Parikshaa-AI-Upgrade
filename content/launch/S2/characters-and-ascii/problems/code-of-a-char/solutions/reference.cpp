#include <bits/stdc++.h>
using namespace std;

// Every character is stored as a number: its ASCII code.
int codeOf(char c) {
    return (int)c;
}

// 1 for 'a' or 'A', up to 26 for 'z' or 'Z'. 0 means c is not a letter.
int alphabetPosition(char c) {
    if (c >= 'a' && c <= 'z') return c - 'a' + 1;
    if (c >= 'A' && c <= 'Z') return c - 'A' + 1;
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        char c;
        cin >> c;
        int code = codeOf(c);
        int pos = alphabetPosition(c);
        string shown = pos > 0 ? to_string(pos) : "-";
        out += to_string(code) + " " + shown;  // viz: show
        out += '\n';
    }
    cout << out;
    return 0;
}
