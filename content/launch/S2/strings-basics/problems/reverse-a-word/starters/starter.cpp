#include <bits/stdc++.h>
using namespace std;

// Return a new string with the characters of s in the opposite order.
string reverseWord(const string& s) {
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
        out += reverseWord(s);
        out += '\n';
    }
    cout << out;
    return 0;
}
