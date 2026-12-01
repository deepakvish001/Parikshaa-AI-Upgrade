#include <bits/stdc++.h>
using namespace std;

bool isMirror(const string& s, int lo, int hi) {
    while (lo < hi) {
        if (s[lo] != s[hi]) return false;
        lo++;
        hi--;
    }
    return true;
}

// Wrong: forgets pieces.pop_back() after the call. The pieces of an earlier branch stay
// in the list, so every way after the first one starts with leftovers.
void place(const string& s, int start, vector<string>& pieces, vector<string>& ways) {
    if (start == (int)s.size()) {
        string w;
        for (size_t i = 0; i < pieces.size(); i++) {
            if (i) w += ' ';
            w += pieces[i];
        }
        ways.push_back(w);
        return;
    }
    for (int end = start; end < (int)s.size(); end++) {
        if (isMirror(s, start, end)) {
            pieces.push_back(s.substr(start, end - start + 1));
            place(s, end + 1, pieces, ways);
        }
    }
}

int main() {
    string s;
    cin >> s;
    vector<string> pieces, ways;
    place(s, 0, pieces, ways);
    cout << ways.size() << "\n";
    for (const string& w : ways) cout << w << "\n";
    return 0;
}
