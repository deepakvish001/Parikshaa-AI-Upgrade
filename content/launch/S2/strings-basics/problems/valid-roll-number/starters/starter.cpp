#include <bits/stdc++.h>
using namespace std;

// Return true if s is a valid roll number: exactly 7 characters, 2 digits,
// 2 capital letters, then 3 digits. Else return false.
bool isValidRoll(const string& s) {
    // TODO: your code here
    return false;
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
        out += isValidRoll(s) ? "VALID" : "INVALID";
        out += '\n';
    }
    cout << out;
    return 0;
}
