#include <bits/stdc++.h>
using namespace std;

bool keep(char c) {
    // Letters and digits are kept; spaces and punctuation are skipped.
    return isalnum((unsigned char)c) != 0;
}

string check(const string& s) {
    // Positions printed are 1-based places in the original line.
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        if (!keep(s[l])) {
            l++;  // viz: skip-left
        } else if (!keep(s[r])) {
            r--;  // viz: skip-right
        } else {
            char a = (char)tolower((unsigned char)s[l]), b = (char)tolower((unsigned char)s[r]);  // viz: compare
            if (a != b) return "NO " + to_string(l + 1) + " " + to_string(r + 1);
            l++;
            r--;
        }
    }
    return "YES";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    int t = stoi(line);
    string out;
    for (int i = 0; i < t; i++) {
        getline(cin, line);
        if (!line.empty() && line.back() == '\r') line.pop_back();
        out += check(line);
        out += '\n';
    }
    cout << out;
    return 0;
}
