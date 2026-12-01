#include <bits/stdc++.h>
using namespace std;

// seen[c] says "letter c is already in the line". A capital is first turned into its small
// letter, so A and a fill the same box. Anything that is not a letter is skipped.
// found grows only the first time a box is filled, so a repeated letter is counted once.
int countMissing(const string& line) {
    bool seen[26] = {false};
    int found = 0;
    for (int i = 0; i < (int)line.size(); i++) {
        char ch = line[i];
        if (ch >= 'A' && ch <= 'Z') ch = (char)(ch - 'A' + 'a');
        if (ch >= 'a' && ch <= 'z') {
            int c = ch - 'a';
            if (!seen[c]) {
                seen[c] = true;
                found++;  // viz: new
            }
        }
    }
    return 26 - found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    if (!line.empty() && line.back() == '\r') line.pop_back();
    int missing = countMissing(line);
    string answer = missing == 0 ? "YES" : to_string(missing);
    cout << answer << '\n';  // viz: print
    return 0;
}
