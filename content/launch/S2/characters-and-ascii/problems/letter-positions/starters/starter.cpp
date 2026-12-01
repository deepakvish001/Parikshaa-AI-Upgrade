#include <bits/stdc++.h>
using namespace std;

// Return the alphabet position of the letter c: 'a' or 'A' is 1, 'z' or 'Z' is 26.
int positionOf(char c) {
    // TODO: your code here
    return 0;
}

// Return the positionOf every letter of s, in order.
vector<int> letterPositions(const string& s) {
    vector<int> res(s.size(), 0);
    // TODO: your code here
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
