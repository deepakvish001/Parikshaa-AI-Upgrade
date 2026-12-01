#include <bits/stdc++.h>
using namespace std;

int prec(char op) { return op == '^' ? 3 : (op == '*' || op == '/') ? 2 : 1; }
bool rightAssoc(char op) { return op == '^'; }

string join(const vector<string>& v) {
    if (v.empty()) return "(empty)";
    string s;
    for (const string& t : v) s += (s.empty() ? "" : " ") + t;
    return s;
}

// Shunting-yard on single-digit tokens, printing the output and the operator stack
// after every token. Then evaluate the postfix result.
int main() {
    string expr = "4 + 2 ^ 3 ^ 2 - 1";
    cout << "infix: " << expr << "\n";
    vector<string> out, ops;
    for (char c : expr) {
        if (c == ' ') continue;
        string why;
        if (isdigit((unsigned char)c)) {
            out.push_back(string(1, c));
            why = "number -> output";
        } else {
            vector<string> popped;
            while (!ops.empty() && (prec(ops.back()[0]) > prec(c) ||
                                    (prec(ops.back()[0]) == prec(c) && !rightAssoc(c)))) {
                popped.push_back(ops.back());
                out.push_back(ops.back());
                ops.pop_back();
            }
            if (!popped.empty()) why = "pop " + join(popped) + ", push " + c;
            else if (ops.empty()) why = string("empty stack, push ") + c;
            else if (prec(ops.back()[0]) < prec(c)) why = "top " + ops.back() + " is lower, push " + c;
            else why = "top " + ops.back() + " is equal but " + c + " is right-assoc, push " + c;
            ops.push_back(string(1, c));
        }
        cout << "'" << c << "' " << why << " | out: " << join(out) << " | ops: " << join(ops) << "\n";
    }
    vector<string> popped;
    while (!ops.empty()) { popped.push_back(ops.back()); out.push_back(ops.back()); ops.pop_back(); }
    cout << "end: pop " << join(popped) << " | out: " << join(out) << " | ops: (empty)\n";

    vector<long long> st;  // evaluate the postfix
    for (const string& t : out) {
        if (isdigit((unsigned char)t[0])) { st.push_back(t[0] - '0'); continue; }
        long long b = st.back(); st.pop_back();
        long long a = st.back(); st.pop_back();
        long long r = 1;
        if (t == "+") r = a + b;
        else if (t == "-") r = a - b;
        else if (t == "*") r = a * b;
        else if (t == "/") r = a / b;
        else for (int k = 0; k < b; k++) r *= a;
        st.push_back(r);
    }
    cout << "value: " << st.back() << "\n";
}
