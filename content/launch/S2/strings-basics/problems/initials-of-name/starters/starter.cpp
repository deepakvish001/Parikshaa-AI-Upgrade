#include <bits/stdc++.h>
using namespace std;

// Return the capital first letter of every word in name, joined by dots, like "R.K.S".
// Words can be separated by more than one space, and the line can start with spaces.
string initialsOf(const string& name) {
    // TODO: your code here
    return "";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string name;
    getline(cin, name);  // finish the line that held t
    string out;
    while (t--) {
        getline(cin, name);
        out += initialsOf(name);
        out += '\n';
    }
    cout << out;
    return 0;
}
