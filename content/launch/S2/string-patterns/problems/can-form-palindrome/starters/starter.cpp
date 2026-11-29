#include <bits/stdc++.h>
using namespace std;

// If the letters of w can be rearranged into a palindrome, return the smallest such
// palindrome in dictionary order. If they cannot, return "".
string smallestPalindrome(const string& w) {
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
        string w;
        cin >> w;
        string p = smallestPalindrome(w);
        out += p.empty() ? "NO" : "YES " + p;
        out += '\n';
    }
    cout << out;
    return 0;
}
