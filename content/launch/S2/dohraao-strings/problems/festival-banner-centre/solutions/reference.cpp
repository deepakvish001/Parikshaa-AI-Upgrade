#include <bits/stdc++.h>
using namespace std;

// The stars split as evenly as possible; an odd star goes to the right side.
string centreLine(const string& line, int w) {
    int pad = w - (int)line.size();
    int left = pad / 2;
    int right = pad - left;  // viz: pad
    return string(left, '*') + line + string(right, '*');
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int w, t;
    cin >> w >> t;
    string rest;
    getline(cin, rest);  // eat the end of the first line
    string out;
    for (int k = 0; k < t; k++) {
        string line;
        getline(cin, line);
        string banner = centreLine(line, w);
        out += banner;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
