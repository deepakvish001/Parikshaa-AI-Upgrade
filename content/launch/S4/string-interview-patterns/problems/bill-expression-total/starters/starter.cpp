#include <bits/stdc++.h>
using namespace std;

long long evaluate(const string& s) {
    // TODO: return the value of the bill line s (numbers, + - *, spaces; * before + and -).
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    int t = stoi(line);
    string out;
    for (int k = 0; k < t; k++) {
        getline(cin, line);   // the whole line: it can contain spaces
        if (!line.empty() && line.back() == '\r') line.pop_back();
        out += to_string(evaluate(line));
        out += '\n';
    }
    cout << out;
    return 0;
}
