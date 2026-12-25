#include <bits/stdc++.h>
using namespace std;

// Return the letters in the order of the language, or "-1".
string scriptOrder(const vector<string>& words) {
    bool seen[26] = {}, before[26][26] = {}, done[26] = {};
    int waiting[26] = {}, total = 0;
    for (const string& word : words)
        for (char ch : word)
            if (!seen[ch - 'a']) {
                seen[ch - 'a'] = true;
                total++;
            }
    for (size_t i = 1; i < words.size(); i++) {
        const string &a = words[i - 1], &b = words[i];
        size_t j = 0;
        while (j < a.size() && j < b.size() && a[j] == b[j]) j++;
        if (j < a.size() && j < b.size()) {
            int x = a[j] - 'a', y = b[j] - 'a';
            if (!before[x][y]) {
                before[x][y] = true;  // viz: rule
                waiting[y]++;
            }
        } else if (a.size() > b.size()) {
            return "-1";
        }
    }
    string order;
    while (true) {
        int c = 0;
        while (c < 26 && (!seen[c] || done[c] || waiting[c] > 0)) c++;
        if (c == 26) break;
        done[c] = true;
        order += char('a' + c);  // viz: take
        for (int d = 0; d < 26; d++)
            if (before[c][d]) waiting[d]--;
    }
    return (int)order.size() == total ? order : "-1";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> words(n);
    for (string& word : words) cin >> word;
    cout << scriptOrder(words) << '\n';
    return 0;
}
