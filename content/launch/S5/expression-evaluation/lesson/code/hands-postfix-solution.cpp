#include <bits/stdc++.h>
using namespace std;

// Evaluate one postfix line. Return the value as text, or "ERROR".
string evaluate(const string& line) {
    vector<long long> st;
    stringstream in(line);
    string t;
    while (in >> t) {
        bool number = isdigit((unsigned char)t[0]) ||
                      (t.size() > 1 && t[0] == '-' && isdigit((unsigned char)t[1]));
        if (number) { st.push_back(stoll(t)); continue; }
        if (st.size() < 2) return "ERROR";        // the operator has no two values
        long long b = st.back(); st.pop_back();   // right operand first
        long long a = st.back(); st.pop_back();
        char op = t[0];
        if (op == '/' && b == 0) return "ERROR";  // division by zero
        if (op == '+') st.push_back(a + b);
        else if (op == '-') st.push_back(a - b);
        else if (op == '*') st.push_back(a * b);
        else st.push_back(a / b);
    }
    if (st.size() != 1) return "ERROR";           // values left over
    return to_string(st.back());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string line;
    getline(cin, line);  // finish the first line
    string out;
    for (int k = 0; k < t; k++) {
        getline(cin, line);
        out += evaluate(line) + "\n";
    }
    cout << out;
}
