#include <bits/stdc++.h>
using namespace std;

// Return every letter that is in both a and b, once each, in a-z order, like "ap".
// If no letter is in both words, return "NONE".
string commonLetters(const string& a, const string& b) {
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
        string a, b;
        cin >> a >> b;
        out += commonLetters(a, b);
        out += '\n';
    }
    cout << out;
    return 0;
}
