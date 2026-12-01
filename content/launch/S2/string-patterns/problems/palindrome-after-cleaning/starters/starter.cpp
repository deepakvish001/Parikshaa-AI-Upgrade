#include <bits/stdc++.h>
using namespace std;

// Return true if line reads the same both ways when you keep only letters and digits
// and treat a capital and its small letter as equal. Spaces and punctuation are ignored.
bool isCleanPalindrome(const string& line) {
    // TODO: your code here
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string line;
    getline(cin, line);  // finish the line that held t
    string out;
    while (t--) {
        getline(cin, line);
        if (!line.empty() && line.back() == '\r') line.pop_back();
        out += isCleanPalindrome(line) ? "YES" : "NO";
        out += '\n';
    }
    cout << out;
    return 0;
}
