#include <bits/stdc++.h>
using namespace std;

// Wrong: makes only s[0] a capital, so only the first word of the line changes.
string capitaliseWords(const string& line) {
    string s = line;
    s[0] = toupper(s[0]);
    return s;
}

int main() {
    string line;
    getline(cin, line);
    cout << capitaliseWords(line) << '\n';
    return 0;
}
