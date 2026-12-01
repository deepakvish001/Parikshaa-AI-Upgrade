#include <bits/stdc++.h>
using namespace std;

// Return the smallest number of single-letter changes that make w a palindrome.
int countChanges(const string& w) {
    // TODO: your code here
    return 0;
}

// Return the smallest palindrome in dictionary order that you can get from w
// with exactly countChanges(w) changes.
string fixWord(const string& w) {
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
        out += to_string(countChanges(w)) + " " + fixWord(w);
        out += '\n';
    }
    cout << out;
    return 0;
}
