#include <bits/stdc++.h>
using namespace std;

// Is s[a..b] a mirror word? (empty when a > b: yes)
bool is_mirror(const string &s, int a, int b) {
    while (a < b) {
        if (s[a] != s[b]) return false;
        a++;
        b--;
    }
    return true;
}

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
    unordered_map<string, long long> count;
    count.reserve(2 * n + 2);
    for (const string &w : words) count[w]++;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        const string &w = words[i];
        int L = w.size();
        string back(w.rbegin(), w.rend());
        // w on the LEFT: w = x + rest with rest a mirror word; the partner on the right is reverse(x)
        for (int k = 0; k <= L; k++) {
            if (is_mirror(w, k, L - 1)) {
                auto it = count.find(back.substr(L - k));
                if (it != count.end()) {
                    total += it->second;   // viz: right
                }
            }
        }
        // w on the RIGHT, partner strictly shorter: w = head + y with head a mirror word (not empty);
        // the partner on the left is reverse(y)
        for (int m = 1; m <= L; m++) {
            if (is_mirror(w, 0, m - 1)) {
                auto it = count.find(back.substr(0, L - m));
                if (it != count.end()) {
                    total += it->second;   // viz: left
                }
            }
        }
        if (w == back) {
            total -= 1;   // viz: self
        }
    }
    cout << total << '\n';
    return 0;
}
