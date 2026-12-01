#include <bits/stdc++.h>
using namespace std;

// Evaluate one postfix line. Return the value as text, or "ERROR".
string evaluate(const string& line) {
    vector<long long> st;
    stringstream in(line);
    string t;
    while (in >> t) {
        // TODO: a token is a number (it may start with '-', like -5) or one of + - * /.
        // A number is pushed. An operator needs 2 values: pop b (the top), then a,
        // and push a op b. Return "ERROR" if there are fewer than 2 values, or on
        // division by zero.
    }
    // TODO: exactly one value must be left; otherwise return "ERROR".
    return "ERROR";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string line;
    getline(cin, line);  // finish the first line
    string out;
    for (int k = 0; k < t; k++) {
        getline(cin, line);
        out += evaluate(line) + "\n";
    }
    cout << out;
}
