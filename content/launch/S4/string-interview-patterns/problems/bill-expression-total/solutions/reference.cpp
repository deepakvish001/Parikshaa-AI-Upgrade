#include <bits/stdc++.h>
using namespace std;

// One pass with a running term: total holds the closed terms, term is the term being built,
// with its sign. * multiplies the term; + or - closes it and starts a new one.
long long evaluate(const string& s) {
    long long total = 0, term = 0;
    char op = '+';   // the operator just before the number being read
    size_t i = 0, n = s.size();
    while (i < n) {
        char c = s[i];
        if (c == ' ') {
            i++;
        } else if (c >= '0' && c <= '9') {
            long long x = 0;
            while (i < n && s[i] >= '0' && s[i] <= '9') {
                x = x * 10 + (s[i] - '0');
                i++;
            }
            if (op == '*') {
                term = term * x;  // viz: times
            } else {
                total += term;
                term = (op == '+') ? x : -x;  // viz: new-term
            }
        } else {
            op = c;
            i++;
        }
    }
    return total + term;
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
