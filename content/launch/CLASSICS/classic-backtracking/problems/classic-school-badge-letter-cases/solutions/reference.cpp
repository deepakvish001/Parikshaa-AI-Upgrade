#include <bits/stdc++.h>
using namespace std;

void stamp(const string& s, size_t i, string& path, vector<string>& codes) {
    if (i == s.size()) {
        codes.push_back(path);  // viz: save
        return;
    }
    unsigned char c = s[i];
    if (isdigit(c)) {
        path[i] = c;  // viz: put
        stamp(s, i + 1, path, codes);
    } else {
        path[i] = toupper(c);
        stamp(s, i + 1, path, codes);
        path[i] = tolower(c);
        stamp(s, i + 1, path, codes);
    }
}

// Return every case variant of s (digits fixed), in dictionary order.
vector<string> badgeCases(const string& s) {
    vector<string> codes;
    string path = s;
    stamp(s, 0, path, codes);
    return codes;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    for (const string& code : badgeCases(s)) cout << code << '\n';
    return 0;
}
