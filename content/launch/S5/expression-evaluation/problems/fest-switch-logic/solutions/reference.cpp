#include <bits/stdc++.h>
using namespace std;

// ! binds tightest, then &, then ^, then |, and > (implies) is the weakest.
int precOf(char op) {
    if (op == '!') return 4;
    if (op == '&') return 3;
    if (op == '^') return 2;
    if (op == '|') return 1;
    return 0;  // '>'
}

void applyTop(vector<int>& vals, vector<char>& ops) {
    // Pop one operator and its operand(s), push the result (1 = T, 0 = F).
    char op = ops.back(); ops.pop_back();
    int a, b, val;
    if (op == '!') {
        a = vals.back(); vals.pop_back();
        b = a;
        val = 1 - a;
    } else {
        b = vals.back(); vals.pop_back();  // right operand: pushed last
        a = vals.back(); vals.pop_back();
        if (op == '&') val = a & b;
        else if (op == '^') val = a ^ b;
        else if (op == '|') val = a | b;
        else val = (1 - a) | b;  // a > b is false only for T > F
    }
    vals.push_back(val);  // viz: reduce
}

char evaluate(const string& s) {
    vector<int> vals;  // 1 for T, 0 for F
    vector<char> ops;  // '(' , '!' and binary operators waiting for their right side
    for (char c : s) {
        if (c == 'T' || c == 'F') {
            vals.push_back(c == 'T' ? 1 : 0);
        } else if (c == '(' || c == '!') {
            // '!' is a prefix operator: nothing on its left belongs to it, so it pops nothing.
            ops.push_back(c);
        } else if (c == ')') {
            while (ops.back() != '(') applyTop(vals, ops);
            ops.pop_back();
        } else {
            // Pop while the top is stronger, or equally strong and c is left-associative.
            // '>' is right-associative: an equal '>' on top must wait.
            while (!ops.empty() && ops.back() != '(' &&
                   (precOf(ops.back()) > precOf(c) || (precOf(ops.back()) == precOf(c) && c != '>')))
                applyTop(vals, ops);
            ops.push_back(c);
        }
    }
    while (!ops.empty()) applyTop(vals, ops);
    char result = vals.back() == 1 ? 'T' : 'F';  // viz: done
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string s, out;
    for (int q = 0; q < t; q++) {
        cin >> s;
        out += evaluate(s);
        out += '\n';
    }
    cout << out;
    return 0;
}
