#include <bits/stdc++.h>
using namespace std;

// Wrong: getline right after cin >> n reads the empty rest of the first line. That empty string is
// taken as the first name, so the output starts with an empty name and the last name is never read.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    string out;
    for (int i = 0; i < n; i++) {
        string line;
        getline(cin, line);
        stringstream ss(line);
        string w, surname, initials;
        while (ss >> w) {
            if (!surname.empty()) {
                initials += (char)toupper(surname[0]);
                initials += '.';
            }
            surname = w;
        }
        for (char& c : surname) c = (char)toupper(c);
        out += surname + " " + initials + "\n";
    }
    cout << out;
    return 0;
}
