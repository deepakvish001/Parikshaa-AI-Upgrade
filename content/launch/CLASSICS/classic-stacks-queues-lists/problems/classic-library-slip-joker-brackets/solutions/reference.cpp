#include <bits/stdc++.h>
using namespace std;

// Return true if the slip can be read as balanced brackets.
bool canBalance(const string& s) {
    int lo = 0, hi = 0;
    for (char ch : s) {
        lo += ch == '(' ? 1 : -1;
        hi += ch == ')' ? -1 : 1;
        if (hi < 0) return false;
        lo = lo > 0 ? lo : 0;  // viz: step
    }
    return lo == 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        string s;
        cin >> s;
        cout << (canBalance(s) ? "YES" : "NO") << '\n';
    }
    return 0;
}
