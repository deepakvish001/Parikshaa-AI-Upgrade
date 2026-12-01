#include <bits/stdc++.h>
using namespace std;

// Two boxes of 26: inA[c] says "letter c is somewhere in a", inB[c] the same for b.
// Repeats only set a box to true again. Then walk c from 0 to 25, so the answer comes out
// in a-z order with every letter once.
string commonLetters(const string& a, const string& b) {
    bool inA[26] = {false}, inB[26] = {false};
    for (char ch : a) inA[ch - 'a'] = true;
    for (char ch : b) inB[ch - 'a'] = true;
    string r;
    for (int c = 0; c < 26; c++) {
        if (inA[c] && inB[c]) {
            r += (char)('a' + c);  // viz: both
        }
    }
    if (r.empty()) return "NONE";
    return r;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string a, b;
        cin >> a >> b;
        string answer = commonLetters(a, b);
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
