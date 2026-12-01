#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    int n = stoi(line);
    // 1 word per line; a blank line is the empty word (so read lines, not tokens)
    vector<string> words(n);
    for (int i = 0; i < n; i++) {
        if (!getline(cin, words[i])) words[i] = "";
        if (!words[i].empty() && words[i].back() == '\r') words[i].pop_back();
    }
    long long total = 0;
    // TODO: count the ordered pairs (i, j), i != j, for which words[i] + words[j] reads the same backwards
    cout << total << '\n';
    return 0;
}
