#include <bits/stdc++.h>
using namespace std;

// Move each lowercase letter k places forward, wrapping after 'z'; keep everything else.
string shiftText(string s, int k) {
    for (char &c : s)
        if (c >= 'a' && c <= 'z') c = (char)('a' + (c - 'a' + k) % 26);
    return s;
}

int main() {
    int k;
    cin >> k;
    string line;
    getline(cin, line);              // eat the end of the line with k
    getline(cin, line);              // the text, spaces included
    cout << shiftText(line, k) << '\n';
    return 0;
}
