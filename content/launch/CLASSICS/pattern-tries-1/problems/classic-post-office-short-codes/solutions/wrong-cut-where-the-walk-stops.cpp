#include <bits/stdc++.h>
using namespace std;

// Return every word replaced by the shortest code it begins with.
vector<string> shortenWords(const vector<string>& codes, const vector<string>& words) {
    vector<array<int, 26>> child(1);
    child[0].fill(0);
    vector<char> isEnd(1, 0);
    for (const string& code : codes) {
        int node = 0;
        for (char ch : code) {
            int c = ch - 'a';
            if (!child[node][c]) {
                child[node][c] = child.size();
                array<int, 26> empty{};
                child.push_back(empty);
                isEnd.push_back(0);
            }
            node = child[node][c];
        }
        isEnd[node] = 1;
    }
    vector<string> out;
    for (const string& word : words) {
        int node = 0;
        size_t cut = word.size();
        for (size_t i = 0; i < word.size(); i++) {
            node = child[node][word[i] - 'a'];
            if (!node) {
                if (i > 0) cut = i;
                break;
            }
            if (isEnd[node]) {
                cut = i + 1;
                break;
            }
        }
        out.push_back(word.substr(0, cut));  // viz: word
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<string> codes(m);
    for (string& code : codes) cin >> code;
    int n;
    cin >> n;
    vector<string> words(n);
    for (string& word : words) cin >> word;
    vector<string> out = shortenWords(codes, words);
    for (size_t i = 0; i < out.size(); i++) cout << (i ? " " : "") << out[i];
    cout << '\n';
    return 0;
}
