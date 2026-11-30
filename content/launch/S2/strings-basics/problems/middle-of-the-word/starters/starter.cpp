#include <bits/stdc++.h>
using namespace std;

// Return the middle character of s (odd length) or the two middle characters (even length).
string middlePart(const string& s) {
    // TODO: your code here
    return "?";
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
        out += middlePart(s);
        out += '\n';
    }
    cout << out;
    return 0;
}
