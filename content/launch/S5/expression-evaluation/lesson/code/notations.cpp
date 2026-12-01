#include <bits/stdc++.h>
using namespace std;

// One expression written three ways. Prefix and postfix need no brackets.
long long apply(long long a, char op, long long b) {
    if (op == '+') return a + b;
    if (op == '-') return a - b;
    if (op == '*') return a * b;
    return a / b;
}

bool isOp(const string& t) { return t.size() == 1 && string("+-*/").find(t[0]) != string::npos; }

vector<string> split(const string& s) {
    vector<string> tokens;
    stringstream in(s);
    string t;
    while (in >> t) tokens.push_back(t);
    return tokens;
}

// Postfix: scan left to right. The first pop is the RIGHT operand.
long long evalPostfix(const string& s) {
    vector<long long> st;
    for (const string& t : split(s)) {
        if (!isOp(t)) { st.push_back(stoll(t)); continue; }
        long long b = st.back(); st.pop_back();
        long long a = st.back(); st.pop_back();
        st.push_back(apply(a, t[0], b));
    }
    return st.back();
}

// Prefix: scan right to left. Now the first pop is the LEFT operand.
long long evalPrefix(const string& s) {
    vector<string> tk = split(s);
    vector<long long> st;
    for (int i = (int)tk.size() - 1; i >= 0; i--) {
        if (!isOp(tk[i])) { st.push_back(stoll(tk[i])); continue; }
        long long a = st.back(); st.pop_back();
        long long b = st.back(); st.pop_back();
        st.push_back(apply(a, tk[i][0], b));
    }
    return st.back();
}

// Postfix back to infix: the same scan, but the stack holds strings, not numbers.
string postfixToInfix(const string& s) {
    vector<string> st;
    for (const string& t : split(s)) {
        if (!isOp(t)) { st.push_back(t); continue; }
        string b = st.back(); st.pop_back();
        string a = st.back(); st.pop_back();
        st.push_back("(" + a + " " + t + " " + b + ")");
    }
    return st.back();
}

int main() {
    vector<array<string, 3>> rows = {
        {"(8 - 3) * (2 + 4)", "* - 8 3 + 2 4", "8 3 - 2 4 + *"},
        {"8 - 3 * 2 + 4", "+ - 8 * 3 2 4", "8 3 2 * - 4 +"},
        {"8 - (3 - (2 - 4))", "- 8 - 3 - 2 4", "8 3 2 4 - - -"},
    };
    for (auto& r : rows) {
        cout << "infix   " << r[0] << "\n";
        cout << "prefix  " << r[1] << " = " << evalPrefix(r[1]) << "\n";
        cout << "postfix " << r[2] << " = " << evalPostfix(r[2]) << "\n";
        cout << "rebuilt " << postfixToInfix(r[2]) << "\n\n";
    }
}
