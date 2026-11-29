#include <bits/stdc++.h>
using namespace std;

// Wrong: takes name[0] as the first initial, then for EVERY space adds a dot and the next
// character. Two spaces in a row add a dot and a space; a space at the start becomes an initial.
string initialsOf(const string& name) {
    string r;
    r += (char)toupper(name[0]);
    for (int i = 0; i + 1 < (int)name.size(); i++) {
        if (name[i] == ' ') {
            r += '.';
            r += (char)toupper(name[i + 1]);
        }
    }
    return r;
}

int main() {
    int t;
    cin >> t;
    string name;
    getline(cin, name);
    while (t--) {
        getline(cin, name);
        cout << initialsOf(name) << '\n';
    }
    return 0;
}
