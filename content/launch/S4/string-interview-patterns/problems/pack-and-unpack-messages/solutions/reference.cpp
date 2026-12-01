#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        string kind;
        cin >> kind;
        if (kind == "ENCODE") {
            int k;
            cin >> k;
            for (int t = 0; t < k; t++) {
                string w;
                cin >> w;
                string piece = to_string(w.size()) + "#" + w;
                out += piece;   // viz: pack
            }
            out += '\n';
        } else {
            string s;
            cin >> s;
            vector<string> words;
            size_t i = 0;
            while (i < s.size()) {
                size_t j = s.find('#', i);   // the first '#' after i ends the length
                size_t length = stoul(s.substr(i, j - i));
                string word = s.substr(j + 1, length);
                words.push_back(word);   // viz: unpack
                i = j + 1 + length;
            }
            out += to_string(words.size());
            for (const string &w : words) {
                out += ' ';
                out += w;
            }
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
