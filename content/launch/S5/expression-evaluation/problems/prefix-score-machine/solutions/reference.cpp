#include <bits/stdc++.h>
using namespace std;

long long evaluatePrefix(const vector<string>& tokens) {
    // Prefix: scan from the RIGHT end. A number is pushed; an operator pops its two operands.
    vector<long long> stk;
    for (int i = (int)tokens.size() - 1; i >= 0; i--) {
        const string& tok = tokens[i];
        if (tok == "+" || tok == "-" || tok == "*") {
            // The operand pushed last is the one written first: the LEFT operand.
            long long a = stk.back(); stk.pop_back();
            long long b = stk.back(); stk.pop_back();
            long long val;
            if (tok == "+") val = a + b;
            else if (tok == "-") val = a - b;
            else val = a * b;
            stk.push_back(val);  // viz: apply
        } else {
            stk.push_back(stoll(tok));
        }
    }
    long long result = stk.back();  // viz: done
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    int t = stoi(line);
    string out;
    for (int q = 0; q < t; q++) {
        getline(cin, line);
        vector<string> tokens;
        stringstream ss(line);
        string tok;
        while (ss >> tok) tokens.push_back(tok);
        out += to_string(evaluatePrefix(tokens));
        out += '\n';
    }
    cout << out;
    return 0;
}
