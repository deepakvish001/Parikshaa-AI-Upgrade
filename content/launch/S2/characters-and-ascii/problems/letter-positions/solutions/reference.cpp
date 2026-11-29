#include <bits/stdc++.h>
using namespace std;

// Each group counts from its own first letter: 'a' or 'A' is 1, 'z' or 'Z' is 26.
int positionOf(char c) {
    if (c >= 'a' && c <= 'z') return c - 'a' + 1;
    return c - 'A' + 1;
}

vector<int> letterPositions(const string& s) {
    vector<int> res;
    res.reserve(s.size());
    for (char c : s) {
        int p = positionOf(c);
        res.push_back(p);  // viz: pos
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    vector<int> res = letterPositions(s);
    string out;
    for (size_t i = 0; i < res.size(); i++) {
        if (i > 0) out += ' ';
        out += to_string(res[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
