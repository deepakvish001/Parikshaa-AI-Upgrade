#include <bits/stdc++.h>
using namespace std;

// True if s[i .. j] reads the same both ways. s goes by const reference: only i and j change.
bool isPal(const string& s, int i, int j) {
    // Base case: i >= j, zero or one letter is left, and that is always a palindrome.
    if (i >= j) {
        return true;  // viz: base
    }
    char leftCh = s[i];
    char rightCh = s[j];  // viz: pair
    if (leftCh != rightCh) {
        return false;  // viz: differ
    }
    // Leap of faith: the outer pair matches, so the answer is the answer for the inside part.
    return isPal(s, i + 1, j - 1);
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
        bool ok = isPal(w, 0, (int)w.size() - 1);
        out += ok ? "YES\n" : "NO\n";  // viz: print
    }
    cout << out;
    return 0;
}
