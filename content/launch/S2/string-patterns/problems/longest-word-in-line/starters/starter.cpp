#include <bits/stdc++.h>
using namespace std;

// Return the longest word of line. If several words are equally long, return the first one.
// Words are separated by one or more spaces, and the line can start or end with spaces.
string longestWord(const string& line) {
    // TODO: your code here
    return "";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    string best = longestWord(line);
    cout << best << ' ' << best.size() << '\n';
    return 0;
}
