#include <bits/stdc++.h>
using namespace std;

// Wrong: the swap method with a "seen" set per seat. Each distinct word comes out
// once and the count is right, but the swaps shuffle the tail, so the words are not
// in dictionary order: for "abc" it prints cba before cab.
void permuteBySwap(string& s, int pos, vector<string>& out) {
    if (pos == (int)s.size()) {
        out.push_back(s);
        return;
    }
    set<char> seen;
    for (int i = pos; i < (int)s.size(); i++) {
        if (seen.count(s[i])) continue;
        seen.insert(s[i]);
        swap(s[pos], s[i]);
        permuteBySwap(s, pos + 1, out);
        swap(s[pos], s[i]);
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    sort(s.begin(), s.end());
    vector<string> out;
    permuteBySwap(s, 0, out);
    string res;
    for (const string& w : out) {
        res += w;
        res += '\n';
    }
    res += to_string(out.size());
    res += '\n';
    cout << res;
    return 0;
}
