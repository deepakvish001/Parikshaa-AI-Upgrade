#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

string nextWord() {
    while (pos < len && buf[pos] <= ' ') pos++;
    size_t start = pos;
    while (pos < len && buf[pos] > ' ') pos++;
    return string(buf + start, pos - start);
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = stoi(nextWord());
    vector<string> words(n);
    for (int i = 0; i < n; i++) words[i] = nextWord();
    sort(words.begin(), words.end());
    // Equal words now form runs; each run gives 1 (word, count) pair.
    vector<pair<string, int>> pairs;
    for (int k = 0; k < n;) {
        int j = k;
        while (j < n && words[j] == words[k]) j++;
        pairs.emplace_back(words[k], j - k);   // viz: count
        k = j;
    }
    // More often first; for the same count, the word that comes first in the dictionary.
    sort(pairs.begin(), pairs.end(), [](const pair<string, int>& a, const pair<string, int>& b) {
        if (a.second != b.second) return a.second > b.second;
        return a.first < b.first;
    });   // viz: sort
    string out;
    for (const auto& [w, c] : pairs) {
        out += w;
        out += ' ';
        out += to_string(c);
        out += '\n';   // viz: emit
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
