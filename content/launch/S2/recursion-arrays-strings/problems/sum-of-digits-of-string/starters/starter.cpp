#include <bits/stdc++.h>
using namespace std;

// Return the sum of the digits s[i], s[i+1], ..., s[s.size() - 1], using recursion (no loop).
// Base case: i == s.size(), nothing left. One character to its digit: s[i] - '0'.
int digitSum(const string& s, int i) {
    // TODO: your code here
    return 0;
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
        out += to_string(digitSum(s, 0)) + "\n";
    }
    cout << out;
    return 0;
}
