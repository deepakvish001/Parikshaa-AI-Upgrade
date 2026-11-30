#include <bits/stdc++.h>
using namespace std;

// Keep the first bulb of every run of one colour; every other bulb of the run is removed.
int makePretty(const string &s, string &kept) {
    int removed = 0;
    for (size_t i = 0; i < s.size(); i++) {
        if (i > 0 && s[i] == s[i - 1]) {
            removed++;  // viz: remove
        } else {
            kept += s[i];  // viz: keep
        }
    }
    return removed;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string s;
        cin >> s;
        string kept;  // a fresh string for every test
        int removed = makePretty(s, kept);
        out += to_string(removed);
        out += ' ';
        out += kept;
        out += '\n';
    }
    cout << out;
    return 0;
}
