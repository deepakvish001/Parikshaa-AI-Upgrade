#include <bits/stdc++.h>
using namespace std;

// Mistake: reads the length as 1 digit, s[i] - '0', and expects the '#' right after it.
// A word of 10 or more characters has a 2-digit length, and everything after it is cut wrongly.
int main() {
    string s;
    getline(cin, s);
    vector<string> words;
    size_t i = 0;
    while (i < s.size()) {
        int length = s[i] - '0';
        words.push_back(s.substr(i + 2, length));
        i += 2 + length;
    }
    cout << words.size() << "\n";
    for (const string& w : words) cout << w << "\n";
    return 0;
}
