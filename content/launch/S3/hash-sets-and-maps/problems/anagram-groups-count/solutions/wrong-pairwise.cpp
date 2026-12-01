#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: every word is checked against the first word of every group
// found so far, with a 26-letter count. When all words are in different groups, that is about
// n * n / 2 checks: 1.8 * 10^9 for n = 6 * 10^4.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> rep;
    vector<int> size;
    for (int i = 0; i < n; i++) {
        string w;
        cin >> w;
        int found = -1;
        for (int g = 0; g < (int)rep.size() && found < 0; g++) {
            if (rep[g].size() != w.size()) continue;
            int c[26] = {0};
            for (char ch : rep[g]) c[ch - 'a']++;
            for (char ch : w) c[ch - 'a']--;
            bool same = true;
            for (int x = 0; x < 26; x++) if (c[x] != 0) same = false;
            if (same) found = g;
        }
        if (found < 0) {
            rep.push_back(w);
            size.push_back(1);
        } else {
            size[found]++;
        }
    }
    cout << rep.size() << " " << *max_element(size.begin(), size.end()) << "\n";
    return 0;
}
