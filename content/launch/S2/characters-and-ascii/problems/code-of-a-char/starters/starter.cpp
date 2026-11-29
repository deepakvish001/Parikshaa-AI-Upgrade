#include <bits/stdc++.h>
using namespace std;

// Return the ASCII code of the character c.
int codeOf(char c) {
    // TODO: your code here
    return 0;
}

// Return 1..26 if c is a letter ('a' or 'A' is 1), else 0.
int alphabetPosition(char c) {
    // TODO: your code here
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
        out += to_string(code) + " " + shown;
        out += '\n';
    }
    cout << out;
    return 0;
}
