#include <bits/stdc++.h>
using namespace std;

// Mistake: reads each bill with cin >> s, which stops at the first space. "3*45 + 2*120 - 50"
// is read as "3*45", and the next "line" starts with "+".
long long evaluate(const string& s) {
    long long total = 0, term = 0;
    char op = '+';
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
                term = term * x;
            } else {
                total += term;
                term = (op == '+') ? x : -x;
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
    int t;
    cin >> t;
    string out;
    for (int k = 0; k < t; k++) {
        string s;
        cin >> s;
        out += to_string(evaluate(s));
        out += '\n';
    }
    cout << out;
    return 0;
}
