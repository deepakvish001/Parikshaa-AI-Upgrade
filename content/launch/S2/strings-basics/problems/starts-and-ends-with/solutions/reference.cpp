#include <bits/stdc++.h>
using namespace std;

// A piece longer than the word can never fit, so check the length first.
bool startsWith(const string& w, const string& p) {
    int n = (int)w.size(), m = (int)p.size();
    if (m > n) return false;
    return w.substr(0, m) == p;
}

// The last m characters of w start at index n - m.
bool endsWith(const string& w, const string& p) {
    int n = (int)w.size(), m = (int)p.size();
    if (m > n) return false;
    return w.substr(n - m) == p;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string w, p;
        cin >> w >> p;
        bool atStart = startsWith(w, p);
        bool atEnd = endsWith(w, p);  // viz: both
        string label;
        if (atStart && atEnd) label = "BOTH";
        else if (atStart) label = "START";
        else if (atEnd) label = "END";
        else label = "NONE";
        out += label;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
