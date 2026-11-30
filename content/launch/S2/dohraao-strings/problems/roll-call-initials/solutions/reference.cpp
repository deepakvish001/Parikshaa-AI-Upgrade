#include <bits/stdc++.h>
using namespace std;

// The last word is the surname; every word before it gives one initial.
string rollCallName(const string& line) {
    stringstream ss(line);
    string w, surname, initials;
    while (ss >> w) {
        if (!surname.empty()) {
            initials += (char)toupper(surname[0]);  // viz: initial
            initials += '.';
        }
        surname = w;  // the word seen last so far
    }
    for (char& c : surname) c = (char)toupper(c);
    return surname + " " + initials;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    string line;
    getline(cin, line);  // eat the rest of the line with n
    string out;
    for (int i = 0; i < n; i++) {
        getline(cin, line);
        string name = rollCallName(line);
        out += name;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
