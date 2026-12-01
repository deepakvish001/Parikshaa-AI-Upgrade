#include <bits/stdc++.h>
using namespace std;

string toPrefix(const string& s) {
    // A stack of strings: each entry is a finished operand, already written in prefix.
    vector<string> stk;
    for (char c : s) {
        if (c == '+' || c == '-' || c == '*' || c == '/' || c == '^') {
            // Postfix: the right operand was pushed last, so it comes off first.
            string b = move(stk.back()); stk.pop_back();
            string a = move(stk.back()); stk.pop_back();
            string joined;
            joined.reserve(1 + a.size() + b.size());
            joined += c;
            joined += a;
            joined += b;
            stk.push_back(move(joined));  // viz: join
        } else {
            stk.push_back(string(1, c));
        }
    }
    string result = stk.back();  // viz: done
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out, s;
    for (int q = 0; q < t; q++) {
        cin >> s;
        out += toPrefix(s);
        out += '\n';
    }
    cout << out;
    return 0;
}
