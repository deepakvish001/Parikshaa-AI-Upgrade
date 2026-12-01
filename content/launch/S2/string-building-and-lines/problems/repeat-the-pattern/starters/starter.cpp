#include <bits/stdc++.h>
using namespace std;

// Return k copies of w with one '-' between two copies, and no '-' at the start or the end.
// Example: repeatPattern("chai", 3) gives "chai-chai-chai".
// Build it with r += ..., never r = r + ... (that copies the whole string each time).
string repeatPattern(const string& w, int k) {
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
        int k;
        cin >> w >> k;
        out += repeatPattern(w, k);
        out += '\n';
    }
    cout << out;
    return 0;
}
