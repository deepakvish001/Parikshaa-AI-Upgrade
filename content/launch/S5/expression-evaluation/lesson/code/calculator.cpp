#include <bits/stdc++.h>
using namespace std;

// A calculator for + - * / % ^, brackets, unary minus and numbers of any length.
// 'u' is unary minus. Precedence: + - (1) < * / % (2) < u (3) < ^ (4).
struct CalcError { string msg; };

int prec(char op) {
    if (op == '+' || op == '-') return 1;
    if (op == '*' || op == '/' || op == '%') return 2;
    if (op == 'u') return 3;
    return 4;  // '^'
}
bool rightAssoc(char op) { return op == '^' || op == 'u'; }

long long power(long long a, long long e) {
    if (e < 0) throw CalcError{"negative exponent"};
    long long r = 1;
    while (e > 0) {  // fast power: O(log e) steps
        if (e & 1) r *= a;
        e >>= 1;
        if (e > 0) a *= a;
    }
    return r;
}

void reduce(vector<long long>& vals, vector<char>& ops) {
    char op = ops.back(); ops.pop_back();
    long long b = vals.back(); vals.pop_back();
    if (op == 'u') { vals.push_back(-b); return; }  // unary: only one operand
    long long a = vals.back(); vals.pop_back();
    if ((op == '/' || op == '%') && b == 0) throw CalcError{"division by zero"};
    long long r;
    if (op == '+') r = a + b;
    else if (op == '-') r = a - b;
    else if (op == '*') r = a * b;
    else if (op == '/') r = a / b;
    else if (op == '%') r = a % b;
    else r = power(a, b);
    vals.push_back(r);
}

long long calc(const string& s) {
    vector<long long> vals;
    vector<char> ops;
    bool expectNum = true;  // true at the start, after '(' and after an operator
    for (int i = 0; i < (int)s.size(); i++) {
        char c = s[i];
        if (c == ' ') continue;
        if (expectNum) {
            if (isdigit((unsigned char)c)) {
                long long x = 0;
                while (i < (int)s.size() && isdigit((unsigned char)s[i])) x = x * 10 + (s[i++] - '0');
                i--;
                vals.push_back(x);
                expectNum = false;
            } else if (c == '(') {
                ops.push_back('(');
            } else if (c == '-') {
                ops.push_back('u');  // a prefix operator never pops anything
            } else {
                throw CalcError{"unexpected '" + string(1, c) + "' at " + to_string(i)};
            }
        } else {
            if (c == ')') {
                while (!ops.empty() && ops.back() != '(') reduce(vals, ops);
                if (ops.empty()) throw CalcError{"extra ')' at " + to_string(i)};
                ops.pop_back();
            } else if (string("+-*/%^").find(c) != string::npos) {
                while (!ops.empty() && ops.back() != '(' &&
                       (prec(ops.back()) > prec(c) || (prec(ops.back()) == prec(c) && !rightAssoc(c))))
                    reduce(vals, ops);
                ops.push_back(c);
                expectNum = true;
            } else {
                throw CalcError{"unexpected '" + string(1, c) + "' at " + to_string(i)};
            }
        }
    }
    if (expectNum) throw CalcError{"expression ends too early"};
    while (!ops.empty()) {
        if (ops.back() == '(') throw CalcError{"missing ')'"};
        reduce(vals, ops);
    }
    return vals.back();
}

int main() {
    vector<string> exprs = {
        "12 + 30 * 2", "(12 + 30) * 2", "2 ^ 3 ^ 2", "-2 ^ 2", "(-2) ^ 2",
        "10 - -3", "-(4 + 6) * 3", "-17 / 5", "-17 % 5", "100000 * 100000 * 1000",
        "2 ^ 62", "8 / (3 - 3)", "(1 + 2", "1 + 2)", "4 * + 5", "3 4", "2 ^ -1", "5 -",
    };
    for (const string& e : exprs) {
        cout << e << "  ->  ";
        try {
            cout << calc(e) << "\n";
        } catch (const CalcError& err) {
            cout << "error: " << err.msg << "\n";
        }
    }
}
