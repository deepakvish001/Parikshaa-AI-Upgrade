#include <bits/stdc++.h>
using namespace std;

void collectSubsequences(const string& s, int i, string& cur, set<string>& found) {
    if (i == (int)s.size()) {
        // Wrong: no check for an empty cur. The leaf that skips every letter adds "",
        // so the output starts with an empty line and the count is one too big.
        found.insert(cur);
        return;
    }
    collectSubsequences(s, i + 1, cur, found);
    cur.push_back(s[i]);
    collectSubsequences(s, i + 1, cur, found);
    cur.pop_back();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    set<string> found;
    string cur;
    collectSubsequences(s, 0, cur, found);
    string out;
    for (const string& w : found) out += w + "\n";
    out += to_string(found.size()) + "\n";
    cout << out;
    return 0;
}
