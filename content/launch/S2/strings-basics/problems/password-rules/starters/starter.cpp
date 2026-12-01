#include <bits/stdc++.h>
using namespace std;

// Return "STRONG", or the first rule that fails, in this order:
// "SHORT", "NO_UPPER", "NO_LOWER", "NO_DIGIT", "NO_SPECIAL".
// Only the 8 symbols !@#$%^&* count as special.
string checkPassword(const string& p) {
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
        string p;
        cin >> p;
        out += checkPassword(p);
        out += '\n';
    }
    cout << out;
    return 0;
}
