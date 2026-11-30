#include <bits/stdc++.h>
using namespace std;

// Return the whole output as one string: the length of every line, one per line,
// then the longest line itself (the first one on a tie). End every line with '\n'.
// A line can be empty, and spaces count as characters.
string buildReport(const vector<string>& lines) {
    // TODO: your code here
    return "";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    string line;
    getline(cin, line);  // finish the line that held n
    vector<string> lines;
    for (int k = 0; k < n; k++) {
        if (!getline(cin, line)) line = "";
        lines.push_back(line);
    }
    cout << buildReport(lines);
    return 0;
}
