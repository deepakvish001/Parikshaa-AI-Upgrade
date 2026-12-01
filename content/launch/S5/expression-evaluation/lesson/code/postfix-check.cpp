#include <bits/stdc++.h>
using namespace std;

long long apply(long long a, char op, long long b) {
    if (op == '+') return a + b;
    if (op == '-') return a - b;
    if (op == '*') return a * b;
    return a / b;  // C++ division rounds toward zero
}

// Evaluate a postfix line with long long. Return the value, or the first problem found.
string evalPostfix(const string& s) {
    vector<long long> st;
    stringstream in(s);
    string t;
    int pos = 0;
    while (in >> t) {
        pos++;
        // "-5" is a number; "-" alone is an operator. Cast to unsigned char before isdigit.
        bool number = isdigit((unsigned char)t[0]) ||
                      (t.size() > 1 && t[0] == '-' && isdigit((unsigned char)t[1]));
        if (number) { st.push_back(stoll(t)); continue; }
        if (t.size() != 1 || string("+-*/").find(t[0]) == string::npos)
            return "error: unknown token " + t;
        if (st.size() < 2)
            return "error: token " + to_string(pos) + " (" + t + ") needs 2 values, stack has " + to_string(st.size());
        long long b = st.back(); st.pop_back();  // right operand
        long long a = st.back(); st.pop_back();  // left operand
        if (t[0] == '/' && b == 0) return "error: division by zero at token " + to_string(pos);
        st.push_back(apply(a, t[0], b));
    }
    if (st.size() != 1) return "error: " + to_string(st.size()) + " values left, expected 1";
    return to_string(st.back());
}

int main() {
    vector<string> lines = {
        "9 4 - 6 *",
        "-12 5 /",
        "7 -3 -",
        "250000 400000 * 30000 *",
        "4 +",
        "3 4 5 +",
        "6 2 2 - /",
        "2 x *",
    };
    for (const string& s : lines) cout << s << "  ->  " << evalPostfix(s) << "\n";
}
