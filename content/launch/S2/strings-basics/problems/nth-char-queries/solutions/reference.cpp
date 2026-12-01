#include <bits/stdc++.h>
using namespace std;

// Position i counts from 1, so it lives in box i - 1. It exists only when 1 <= i <= n.
string nthChar(const string& s, int i) {
    int n = (int)s.size();
    if (i < 1 || i > n) return "OUT";
    return string(1, s[i - 1]);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int q;
    cin >> s >> q;
    string out;
    while (q--) {
        int i;
        cin >> i;
        string answer = nthChar(s, i);
        out += answer;  // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
