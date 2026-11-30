#include <bits/stdc++.h>
using namespace std;

// Return the sum of a and b, two non-negative numbers given as digit strings
// (up to 10^5 digits, maybe with leading zeros), with no leading zeros ("0" for zero).
// Add digit by digit from the right with a carry; they do not fit in long long.
string addStrings(const string& a, const string& b) {
    // TODO: your code here
    return "";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string a, b, out;
    while (t--) {
        cin >> a >> b;
        out += addStrings(a, b);
        out += '\n';
    }
    cout << out;
    return 0;
}
