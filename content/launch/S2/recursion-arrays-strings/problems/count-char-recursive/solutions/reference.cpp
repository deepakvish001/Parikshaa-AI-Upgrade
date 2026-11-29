#include <bits/stdc++.h>
using namespace std;

// How many times c appears in s[i ..]. Capital and small letters are different.
// s goes by const reference: no copy per call.
int countFrom(const string& s, int i, char c) {
    // Base case: i == n, nothing is left, so the count is 0.
    if (i == (int)s.size()) {
        return 0;  // viz: base
    }
    int here = (s[i] == c) ? 1 : 0;  // viz: look
    // Leap of faith: countFrom(s, i + 1, c) counts c in the rest. Add this letter's 0 or 1.
    int rest = countFrom(s, i + 1, c);
    return here + rest;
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
        int total = countFrom(w, 0, c);
        out += to_string(total);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
