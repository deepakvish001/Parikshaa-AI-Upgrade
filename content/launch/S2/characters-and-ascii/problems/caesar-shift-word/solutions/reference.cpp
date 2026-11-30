#include <bits/stdc++.h>
using namespace std;

// Every letter moves k places forward; after 'z' we start again at 'a'.
string shiftWord(const string& s, int k) {
    int shift = k % 26;
    string res = s;
    for (int i = 0; i < (int)s.size(); i++) {
        int pos = s[i] - 'a';
        int newPos = (pos + shift) % 26;
        res[i] = (char)('a' + newPos);  // viz: shift
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int k;
    cin >> s >> k;
    cout << shiftWord(s, k) << '\n';
    return 0;
}
