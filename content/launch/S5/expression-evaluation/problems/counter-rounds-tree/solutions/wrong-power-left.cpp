#include <bits/stdc++.h>
using namespace std;

// Levels: + - lowest, then * /, then unary minus 'u', then ^ (the strongest). ^ groups right to left.
int precOf(char op) {
    if (op == '+' || op == '-') return 1;
    if (op == '*' || op == '/') return 2;
    if (op == 'u') return 3;
    return 4;  // '^'
}

void applyTop(vector<int>& hts, vector<char>& ops) {
    // One operation becomes one counter job: its round is one more than its latest input.
    char op = ops.back(); ops.pop_back();
    int a, b;
    if (op == 'u') {
        a = hts.back(); hts.pop_back();
        b = a;
    } else {
        b = hts.back(); hts.pop_back();
        a = hts.back(); hts.pop_back();
    }
    int h = max(a, b) + 1;
    hts.push_back(h);
}

// Mistake: pops on an equal level for every operator, so a chain of ^ is grouped left to right
// and (a+b+c)^d^e is counted as ((a+b+c)^d)^e: 4 rounds instead of 3.
int countRounds(const string& s) {
    vector<int> hts;   // for every finished operand: the round in which its value is ready (a letter: 0)
    vector<char> ops;  // '(' and operations still waiting
    bool expect = true;  // true where an operand must start: at the start, after '(' and after any operator
    for (char c : s) {
        if (c >= 'a' && c <= 'z') {
            hts.push_back(0);
            expect = false;
        } else if (c == '(') {
            ops.push_back(c);
        } else if (c == ')') {
            while (ops.back() != '(') applyTop(hts, ops);
            ops.pop_back();
            expect = false;
        } else if (c == '-' && expect) {
            // A minus where an operand should start is unary: push it and pop nothing.
            ops.push_back('u');
        } else {
            int p = precOf(c);
            while (!ops.empty() && ops.back() != '(' &&
                   precOf(ops.back()) >= p)
                applyTop(hts, ops);
            ops.push_back(c);
            expect = true;
        }
    }
    while (!ops.empty()) applyTop(hts, ops);
    int rounds = hts.back();
    return rounds;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string s, out;
    for (int q = 0; q < t; q++) {
        cin >> s;
        out += to_string(countRounds(s));
        out += '\n';
    }
    cout << out;
    return 0;
}
