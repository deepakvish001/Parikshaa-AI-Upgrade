#include <bits/stdc++.h>
using namespace std;

int prec(char op) {
    if (op == '^') return 3;
    if (op == '*' || op == '/') return 2;
    return 1;  // + and -
}
bool rightAssoc(char op) { return op == '^'; }

// Shunting-yard: operands go straight to the output; operators wait on a stack.
string toPostfix(const string& s) {
    string out;
    vector<char> ops;
    auto emit = [&](const string& t) {
        if (!out.empty()) out += ' ';
        out += t;
    };
    for (size_t i = 0; i < s.size(); i++) {
        char c = s[i];
        if (c == ' ') continue;
        if (isalnum((unsigned char)c)) {  // a number like 12 or a name like x1
            size_t j = i;
            while (j < s.size() && isalnum((unsigned char)s[j])) j++;
            emit(s.substr(i, j - i));
            i = j - 1;
        } else if (c == '(') {
            ops.push_back(c);
        } else if (c == ')') {
            while (ops.back() != '(') { emit(string(1, ops.back())); ops.pop_back(); }
            ops.pop_back();  // drop the '(' itself
        } else {
            // Pop while the top must happen first: higher precedence, or equal and left-assoc.
            while (!ops.empty() && ops.back() != '(' &&
                   (prec(ops.back()) > prec(c) || (prec(ops.back()) == prec(c) && !rightAssoc(c)))) {
                emit(string(1, ops.back()));
                ops.pop_back();
            }
            ops.push_back(c);
        }
    }
    while (!ops.empty()) { emit(string(1, ops.back())); ops.pop_back(); }
    return out;
}

long long power(long long a, long long e) {
    long long r = 1;
    while (e-- > 0) r *= a;
    return r;
}

long long evalPostfix(const string& s) {
    vector<long long> st;
    stringstream in(s);
    string t;
    while (in >> t) {
        if (isdigit((unsigned char)t[0])) { st.push_back(stoll(t)); continue; }
        long long b = st.back(); st.pop_back();
        long long a = st.back(); st.pop_back();
        char op = t[0];
        st.push_back(op == '+' ? a + b : op == '-' ? a - b : op == '*' ? a * b : op == '/' ? a / b : power(a, b));
    }
    return st.back();
}

int main() {
    vector<string> exprs = {
        "a + b * c", "(a + b) * c", "a - b - c", "a ^ b ^ c",
        "a * b ^ 2 ^ c - d", "(x1 + 12) * (y - 3) / z",
        "100 - 20 - 30", "2 ^ 3 ^ 2", "(2 ^ 3) ^ 2", "2 * (7 - 3) ^ 2",
    };
    for (const string& e : exprs) {
        string p = toPostfix(e);
        cout << e << "  =>  " << p;
        if (isdigit((unsigned char)e[0]) || (e[0] == '(' && isdigit((unsigned char)e[1])))
            cout << "  = " << evalPostfix(p);
        cout << "\n";
    }
}
