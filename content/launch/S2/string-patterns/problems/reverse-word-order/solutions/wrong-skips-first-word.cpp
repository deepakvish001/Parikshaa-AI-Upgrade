#include <bits/stdc++.h>
using namespace std;

// Wrong: the reverse loop stops at k > 0, so words[0], the first word of the line, is never printed.
string reverseWords(const string& line) {
    vector<string> words;
    stringstream ss(line);
    string w;
    while (ss >> w) words.push_back(w);
    string r = "";
    for (int k = (int)words.size() - 1; k > 0; k--) {
        if (!r.empty()) r += ' ';
        r += words[k];
    }
    return r;
}

int main() {
    string line;
    getline(cin, line);
    cout << reverseWords(line) << '\n';
    return 0;
}
