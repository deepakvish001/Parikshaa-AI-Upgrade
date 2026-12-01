#include <bits/stdc++.h>
using namespace std;

bool isPlainInt32(const string& tok) {
    // TODO: return true if tok is a valid 32-bit signed integer written plainly.
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int k = 0; k < t; k++) {
        string tok;
        cin >> tok;
        out += isPlainInt32(tok) ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
