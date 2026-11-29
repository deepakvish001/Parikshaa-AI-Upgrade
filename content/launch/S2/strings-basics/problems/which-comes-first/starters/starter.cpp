#include <bits/stdc++.h>
using namespace std;

// Return the word that comes first in dictionary order (by character codes),
// or "EQUAL" if a and b are the same text.
string firstInOrder(const string& a, const string& b) {
    // TODO: your code here
    return "EQUAL";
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
        out += firstInOrder(a, b);
        out += '\n';
    }
    cout << out;
    return 0;
}
