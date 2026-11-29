#include <bits/stdc++.h>
using namespace std;

// line is one whole line of words separated by single spaces, like "room b12 has 4 beds".
// Return the sum of the words that are numbers (every character a digit). "b12" and
// "12b" are words, not numbers. A line with no numbers gives 0.
// Tip: stringstream ss(line); while (ss >> w) { ... } visits every word; stoll(w) reads a
// 64-bit number. The sum can pass 2147483647, so keep it in a long long.
long long lineTotal(const string& line) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string line;
    getline(cin, line);  // eat the end of the line that held t
    string out;
    for (int k = 0; k < t; k++) {
        getline(cin, line);
        out += to_string(lineTotal(line));
        out += '\n';
    }
    cout << out;
    return 0;
}
