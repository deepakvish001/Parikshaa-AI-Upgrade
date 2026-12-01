#include <bits/stdc++.h>
using namespace std;

int precOf(char op) {
    if (op == '!') return 4;
    if (op == '&') return 3;
    if (op == '^') return 2;
    if (op == '|') return 1;
    return 0;
}

void applyTop(vector<int>& vals, vector<char>& ops) {
    char op = ops.back(); ops.pop_back();
    if (op == '!') { vals.back() = 1 - vals.back(); return; }
    int b = vals.back(); vals.pop_back();
    int a = vals.back(); vals.pop_back();
    vals.push_back(op == '&' ? (a & b) : op == '^' ? (a ^ b) : op == '|' ? (a | b) : ((1 - a) | b));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        string s;
        cin >> s;
        vector<int> vals;
        vector<char> ops;
        for (char c : s) {
            if (c == 'T' || c == 'F') vals.push_back(c == 'T');
            else if (c == '(' || c == '!') ops.push_back(c);
            else if (c == ')') {
                while (ops.back() != '(') applyTop(vals, ops);
                ops.pop_back();
            } else {
                // Mistake: pops on an equal level for every operator, so > is done left to right:
                // F>F>F becomes (F>F)>F = F instead of F>(F>F) = T.
                while (!ops.empty() && ops.back() != '(' && precOf(ops.back()) >= precOf(c)) applyTop(vals, ops);
                ops.push_back(c);
            }
        }
        while (!ops.empty()) applyTop(vals, ops);
        cout << (vals.back() ? 'T' : 'F') << '\n';
    }
    return 0;
}
