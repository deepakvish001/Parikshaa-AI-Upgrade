#include <bits/stdc++.h>
using namespace std;

// Return the whole output as one string. Let m be the most words in any line.
// Output line j (j = 1..m) has the j-th word of every line that has one, in line order,
// with single spaces between them. Words in a line can be split by many spaces.
// End every output line with '\n'.
string columns(const vector<string>& lines) {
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
    cout << columns(lines);
    return 0;
}
