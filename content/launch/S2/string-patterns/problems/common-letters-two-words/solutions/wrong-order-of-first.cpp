#include <bits/stdc++.h>
using namespace std;

// Wrong: walks the first word and prints each common letter the first time it is seen.
// No repeats, but the order is the order of the first word: papaya apple gives pa, not ap.
string commonLetters(const string& a, const string& b) {
    bool inB[26] = {false}, done[26] = {false};
    for (char ch : b) inB[ch - 'a'] = true;
    string r;
    for (char ch : a) {
        int c = ch - 'a';
        if (inB[c] && !done[c]) {
            r += ch;
            done[c] = true;
        }
    }
    if (r.empty()) return "NONE";
    return r;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string a, b;
        cin >> a >> b;
        cout << commonLetters(a, b) << '\n';
    }
    return 0;
}
