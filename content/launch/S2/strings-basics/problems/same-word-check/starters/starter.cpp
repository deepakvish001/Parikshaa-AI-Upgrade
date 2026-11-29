#include <bits/stdc++.h>
using namespace std;

// Return true if a and b are exactly the same text, else false.
bool sameWord(const string& a, const string& b) {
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
        string a, b;
        cin >> a >> b;
        out += sameWord(a, b) ? "SAME" : "DIFFERENT";
        out += '\n';
    }
    cout << out;
    return 0;
}
