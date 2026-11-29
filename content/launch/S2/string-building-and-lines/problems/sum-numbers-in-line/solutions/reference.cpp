#include <bits/stdc++.h>
using namespace std;

// A word is a number only if every character is a digit: "a12" and "12b" are not.
bool isNumber(const string& w) {
    for (char ch : w) {
        if (ch < '0' || ch > '9') return false;
    }
    return true;
}

long long lineTotal(const string& line) {
    stringstream ss(line);
    string w;
    long long total = 0;
    while (ss >> w) {
        if (isNumber(w)) {
            total += stoll(w);  // viz: add
        }
    }
    return total;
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
        long long answer = lineTotal(line);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
