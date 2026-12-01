#include <bits/stdc++.h>
using namespace std;

// Builds the packed string as packed = packed + piece, and decodes by cutting each piece off the
// front with rest = rest.substr(...). Both make a new copy of a long string for every word: O(L^2).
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
            string packed = "";
            for (int t = 0; t < k; t++) {
                string w;
                cin >> w;
                packed = packed + to_string(w.size()) + "#" + w;
            }
            out += packed;
            out += '\n';
        } else {
            string rest;
            cin >> rest;
            vector<string> words;
            while (!rest.empty()) {
                size_t j = rest.find('#');
                int length = stoi(rest.substr(0, j));
                words.push_back(rest.substr(j + 1, length));
                rest = rest.substr(j + 1 + length);
            }
            out += to_string(words.size());
            for (auto &w : words) {
                out += ' ';
                out += w;
            }
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
