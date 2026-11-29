#include <bits/stdc++.h>
using namespace std;

// Only 'A'..'Z' change; digits and punctuation stay as they are.
string lowerWord(string w) {
    for (char& c : w)
        if (c >= 'A' && c <= 'Z') c = (char)(c - 'A' + 'a');
    return w;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    stringstream ss(line);  // ss >> w skips any run of spaces
    string w, out;
    bool first = true;
    while (ss >> w) {
        string piece = lowerWord(w);
        if (!first) out += ' ';
        out += piece;  // viz: word
        first = false;
    }
    out += '\n';
    cout << out;
    return 0;
}
