#include <bits/stdc++.h>
using namespace std;

// Column j holds the j-th word of every line that has one, in line order.
// Each word is added to its column once, so lines with few words cost little.
string columns(const vector<string>& lines) {
    vector<string> cols;
    for (const string& line : lines) {
        stringstream ss(line);
        string w;
        int j = 0;
        while (ss >> w) {
            if (j == (int)cols.size()) {
                cols.push_back(w);  // viz: new
            } else {
                cols[j] += ' ';
                cols[j] += w;  // viz: add
            }
            j++;
        }
    }
    string out;
    for (const string& col : cols) {
        out += col;
        out += '\n';
    }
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
    cout << columns(lines);
    return 0;
}
