#include <bits/stdc++.h>
using namespace std;

const int LIMIT = 160;

// Greedy: keep adding words to the current part; a word that does not fit (with its joining space) starts a new part.
int countParts(const vector<string>& words) {
    int parts = 1;
    int length = words[0].size();
    for (int i = 1; i < (int)words.size(); i++) {
        int w = words[i].size();
        if (length + 1 + w <= LIMIT) {
            length += 1 + w;
        } else {
            length = w;
            parts++;  // viz: new
        }
    }
    return parts;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string line;
    getline(cin, line);  // eat the rest of the first line
    string out;
    while (t--) {
        getline(cin, line);
        stringstream ss(line);
        vector<string> words;
        string w;
        while (ss >> w) words.push_back(w);
        int answer = countParts(words);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
