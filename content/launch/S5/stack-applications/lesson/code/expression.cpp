#include <bits/stdc++.h>
using namespace std;

// Postfix: numbers go on the stack; an operator pops b (top) then a, and pushes a op b.
long long apply(long long a, char op, long long b) {
    if (op == '+') return a + b;
    if (op == '-') return a - b;
    if (op == '*') return a * b;
    return a / b;
}

long long evalPostfix(const string& s) {
    vector<long long> st;
    stringstream in(s);
    string tok;
    while (in >> tok) {
        if (isdigit((unsigned char)tok[0])) {
            st.push_back(stoll(tok));
        } else {
            long long b = st.back(); st.pop_back();  // the top is the RIGHT operand
            long long a = st.back(); st.pop_back();
            st.push_back(apply(a, tok[0], b));
        }
    }
    return st.back();
}

int prec(char op) { return (op == '+' || op == '-') ? 1 : 2; }

// Infix with two stacks: values and operators. Before pushing an operator, finish every
// operator on top with the same or higher precedence (same: left to right).
long long evalInfix(const string& s) {
    vector<long long> vals;
    vector<char> ops;
    auto reduce = [&]() {
        long long b = vals.back(); vals.pop_back();
        long long a = vals.back(); vals.pop_back();
        char op = ops.back(); ops.pop_back();
        vals.push_back(apply(a, op, b));
    };
    for (int i = 0; i < (int)s.size(); i++) {
        char c = s[i];
        if (c == ' ') continue;
        if (isdigit((unsigned char)c)) {
            long long x = 0;
            while (i < (int)s.size() && isdigit((unsigned char)s[i])) x = x * 10 + (s[i++] - '0');
            i--;
            vals.push_back(x);
        } else if (c == '(') {
            ops.push_back(c);
        } else if (c == ')') {
            while (ops.back() != '(') reduce();
            ops.pop_back();  // drop the '('
        } else {
            while (!ops.empty() && ops.back() != '(' && prec(ops.back()) >= prec(c)) reduce();
            ops.push_back(c);
        }
    }
    while (!ops.empty()) reduce();
    return vals.back();
}

int main() {
    for (string p : {"2 3 4 * +", "5 1 2 + 4 * + 3 -", "10 3 -", "20 4 /"})
        cout << "postfix " << p << " = " << evalPostfix(p) << "\n";
    for (string e : {"2 + 3 * 4", "(2 + 3) * 4", "10 - 4 - 3", "100 / 10 / 5", "2 * (3 + 4) - 5 * (6 - 4)"})
        cout << "infix " << e << " = " << evalInfix(e) << "\n";
}
