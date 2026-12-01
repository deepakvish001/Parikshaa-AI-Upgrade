#include <bits/stdc++.h>
using namespace std;

// Return the smallest p such that p divides s.size() and s is its first p characters
// written again and again (for example "abab" -> 2, "abc" -> 3).
int smallestBlock(const string& s) {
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
        out += to_string(smallestBlock(s));
        out += '\n';
    }
    cout << out;
    return 0;
}
