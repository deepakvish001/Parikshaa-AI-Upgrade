#include <bits/stdc++.h>
using namespace std;

// The key of a word: its 26 letter counts, written with a '#' after each count, so that
// "1#11#" and "11#1#" stay different.
string keyOf(const string& w) {
    int counts[26] = {0};
    for (char c : w) counts[c - 'a']++;
    string key;
    for (int i = 0; i < 26; i++) {
        key += to_string(counts[i]);
        key += '#';
    }
    return key;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    // seen[key] = how many wall words have that key (repeats count every time).
    unordered_map<string, int> seen;
    seen.reserve(2 * n + 1);
    for (int i = 0; i < n; i++) {
        string word;
        cin >> word;
        string key = keyOf(word);
        seen[key]++;  // viz: add
    }
    string out;
    for (int j = 0; j < q; j++) {
        string call;
        cin >> call;
        auto it = seen.find(keyOf(call));
        int ans = (it == seen.end()) ? 0 : it->second;  // viz: answer
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
