#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> words(n);
    for (auto& w : words) cin >> w;
    // key = the letters of the word in sorted order: 2 words are anagrams exactly when their keys are equal
    unordered_map<string, vector<string>> shelves;
    shelves.reserve(2 * n);
    for (const string& w : words) {
        string key = w;
        sort(key.begin(), key.end());
        shelves[key].push_back(w);  // viz: key
    }
    vector<vector<string>> groups;
    groups.reserve(shelves.size());
    for (auto& kv : shelves) {
        vector<string> g = move(kv.second);
        sort(g.begin(), g.end());   // inside a shelf: sorted, repeats kept
        groups.push_back(move(g));
    }
    // shelves ordered by their first (smallest) word
    sort(groups.begin(), groups.end(), [](const vector<string>& a, const vector<string>& b) { return a[0] < b[0]; });
    string out = to_string(groups.size()) + "\n";
    for (const auto& g : groups) {
        for (size_t i = 0; i < g.size(); i++) {
            if (i) out += ' ';
            out += g[i];
        }
        out += '\n';  // viz: shelf
    }
    cout << out;
    return 0;
}
