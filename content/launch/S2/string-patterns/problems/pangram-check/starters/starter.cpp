#include <bits/stdc++.h>
using namespace std;

// Return how many of the 26 letters a to z do NOT appear in line.
// A capital and its small letter are the same letter. Skip everything that is not a letter.
int countMissing(const string& line) {
    // TODO: your code here
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    if (!line.empty() && line.back() == '\r') line.pop_back();
    int missing = countMissing(line);
    if (missing == 0) cout << "YES\n";
    else cout << missing << '\n';
    return 0;
}
