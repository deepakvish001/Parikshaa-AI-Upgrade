#include <bits/stdc++.h>
using namespace std;

// Split an expression into tokens. A '-' is UNARY (we write it "neg") when we expect
// an operand: at the start, after '(' or after another operator.
vector<string> tokenize(const string& s) {
    vector<string> out;
    bool expectOperand = true;
    for (size_t i = 0; i < s.size(); i++) {
        char c = s[i];
        if (c == ' ') continue;
        if (isdigit((unsigned char)c)) {
            long long x = 0;  // read every digit of the number, not just one
            while (i < s.size() && isdigit((unsigned char)s[i])) x = x * 10 + (s[i++] - '0');
            i--;
            out.push_back(to_string(x));
            expectOperand = false;
        } else if (c == ')') {
            out.push_back(")");
            expectOperand = false;
        } else if (c == '-' && expectOperand) {
            out.push_back("neg");
        } else {  // '(' or a binary operator
            out.push_back(string(1, c));
            expectOperand = true;
        }
    }
    return out;
}

int main() {
    for (string e : {"-3 * -(4 - -2)", "12 - -305", "7 -2", "(-8) - 1", "5 * (0 - 9)"}) {
        cout << e << "  :";
        for (const string& t : tokenize(e)) cout << " [" << t << "]";
        cout << "\n";
    }
}
