#include <bits/stdc++.h>
using namespace std;

// Return the run-length form of s: every run of equal letters becomes the letter and then
// the length of the run, like ddddffs -> d4f2s1. A length can have several digits.
string compress(const string& s) {
    // TODO: your code here
    return "";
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
        out += compress(s);
        out += '\n';
    }
    cout << out;
    return 0;
}
