#include <bits/stdc++.h>
using namespace std;

string reverseWords(const string& line) {
    // Store the words first; ss >> w skips every extra space.
    vector<string> words;
    stringstream ss(line);
    string w;
    while (ss >> w) words.push_back(w);
    // Then walk the list from the end. A space goes only between two words.
    string r = "";
    for (int k = (int)words.size() - 1; k >= 0; k--) {
        if (!r.empty()) r += ' ';
        r += words[k];  // viz: take
    }
    return r;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    cout << reverseWords(line) << '\n';
    return 0;
}
