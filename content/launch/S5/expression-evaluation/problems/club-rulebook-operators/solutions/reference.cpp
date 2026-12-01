#include <bits/stdc++.h>
using namespace std;

void moveTop(string& out, vector<char>& ops) {
    // The operator on top is complete: send it to the output.
    char top = ops.back(); ops.pop_back();
    out += top;  // viz: emit
}

// Shunting-yard with a table: prec[c] is the level of c, right[c] is true if c groups right to left.
string toPostfix(const string& s, const array<int, 128>& prec, const array<bool, 128>& right) {
    string out;
    out.reserve(s.size());
    vector<char> ops;
    for (char c : s) {
        if (c >= 'a' && c <= 'z') {
            out += c;
        } else if (c == '(') {
            ops.push_back(c);
        } else if (c == ')') {
            while (ops.back() != '(') moveTop(out, ops);
            ops.pop_back();
        } else {
            int p = prec[(unsigned char)c];
            // Pop while the top is stronger, or equally strong and c groups left to right.
            while (!ops.empty() && ops.back() != '(' &&
                   (prec[(unsigned char)ops.back()] > p || (prec[(unsigned char)ops.back()] == p && !right[(unsigned char)c])))
                moveTop(out, ops);
            ops.push_back(c);
        }
    }
    while (!ops.empty()) moveTop(out, ops);
    string result = out;  // viz: done
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    array<int, 128> prec{};
    array<bool, 128> right{};
    for (int i = 0; i < k; i++) {
        string c, a;
        int p;
        cin >> c >> p >> a;
        prec[(unsigned char)c[0]] = p;
        right[(unsigned char)c[0]] = (a == "R");
    }
    int t;
    cin >> t;
    string s, out;
    for (int q = 0; q < t; q++) {
        cin >> s;
        out += toPostfix(s, prec, right);
        out += '\n';
    }
    cout << out;
    return 0;
}
