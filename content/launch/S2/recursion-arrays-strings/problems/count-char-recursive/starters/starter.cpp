#include <bits/stdc++.h>
using namespace std;

// Return how many times c appears in s[i ..], using recursion (no loop).
// Base case: i == n, the count is 0. Recursive case: (s[i] == c ? 1 : 0) + countFrom(s, i + 1, c).
int countFrom(const string& s, int i, char c) {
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
        string w;
        char c;
        cin >> w >> c;
        out += to_string(countFrom(w, 0, c));
        out += '\n';
    }
    cout << out;
    return 0;
}
