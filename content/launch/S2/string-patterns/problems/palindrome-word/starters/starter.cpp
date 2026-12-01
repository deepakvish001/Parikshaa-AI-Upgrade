#include <bits/stdc++.h>
using namespace std;

// Return true if w reads the same from left to right and from right to left.
bool isPalindrome(const string& w) {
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
        string w;
        cin >> w;
        out += isPalindrome(w) ? "YES" : "NO";
        out += '\n';
    }
    cout << out;
    return 0;
}
