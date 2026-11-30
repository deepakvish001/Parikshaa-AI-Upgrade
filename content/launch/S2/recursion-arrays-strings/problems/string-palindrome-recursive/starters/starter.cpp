#include <bits/stdc++.h>
using namespace std;

// Return true if s[i .. j] reads the same both ways, using recursion (no loop, no reversed copy).
// Base case: i >= j. Recursive case: if s[i] != s[j] the answer is false, else check isPal(s, i + 1, j - 1).
bool isPal(const string& s, int i, int j) {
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
        out += isPal(w, 0, (int)w.size() - 1) ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
