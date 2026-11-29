#include <bits/stdc++.h>
using namespace std;

// Compare the whole word with every shortcut. Only an exact match is replaced.
string expandWord(const string& w, const vector<string>& shorts, const vector<string>& fulls) {
    for (int i = 0; i < (int)shorts.size(); i++) {
        if (w == shorts[i]) return fulls[i];
    }
    return w;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<string> shorts(k), fulls(k);
    for (int i = 0; i < k; i++) cin >> shorts[i] >> fulls[i];
    string rest, message;
    getline(cin, rest);  // eat the end of the last shortcut line
    getline(cin, message);
    stringstream ss(message);
    string w, out;
    bool first = true;
    while (ss >> w) {
        string piece = expandWord(w, shorts, fulls);
        if (!first) out += ' ';
        out += piece;  // viz: word
        first = false;
    }
    out += '\n';
    cout << out;
    return 0;
}
