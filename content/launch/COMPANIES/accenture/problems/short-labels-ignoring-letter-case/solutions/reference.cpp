#include <bits/stdc++.h>
using namespace std;

string shortLabel(const string& s) {
    string out;
    size_t i = 0, n = s.size();
    while (i < n) {
        size_t j = i + 1;
        while (j < n && j - i < 9 && tolower(s[j]) == tolower(s[i])) {
            j++;  // viz: grow
        }
        size_t length = j - i;
        if (length < 3) out.append(length, s[i]);
        else out += char('0' + length), out += s[i];  // viz: write
        i = j;
    }
    return out;
}

int main() {
    string s;
    cin >> s;
    cout << shortLabel(s) << '\n';
    return 0;
}
