#include <bits/stdc++.h>
using namespace std;

// The length of every line, one per line, then the longest line (the first one on a tie).
string buildReport(const vector<string>& lines) {
    string out;
    string best = "";
    for (const string& line : lines) {
        int size = (int)line.size();  // viz: length
        out += to_string(size);
        out += '\n';
        if (size > (int)best.size()) {
            best = line;  // viz: best
        }
    }
    out += best;
    out += '\n';
    return out;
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
