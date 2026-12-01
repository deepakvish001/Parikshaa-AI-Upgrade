#include <bits/stdc++.h>
using namespace std;

// One pass with a stack of open brackets. For every term (a number or a bracket) we know its value
// v and its sign eff in the whole line (the product of the operators in front of it and of all the
// brackets around it). Changing the operator in front of that term changes the total by -2 * eff * v.
struct Frame {
    long long value;  // value inside the bracket so far
    int eff;          // sign of the bracket in the whole line
    int op;           // operator in front of the bracket
    bool hadOp;       // was there an operator in front of it?
};

long long bestAfterOneFlip(const string& s) {
    vector<Frame> stack;
    stack.push_back({0, 1, 1, false});
    int op = 1;
    bool hasOp = false;
    long long best = 0;  // changing nothing is allowed
    size_t i = 0, n = s.size();
    while (i < n) {
        char c = s[i];
        if (isdigit((unsigned char)c)) {
            long long v = 0;
            while (i < n && isdigit((unsigned char)s[i])) v = v * 10 + (s[i++] - '0');
            Frame& top = stack.back();
            int eff = top.eff * op;
            top.value += op * v;  // viz: num
            if (hasOp) {
                best = max(best, -2LL * eff * v);
            }
            hasOp = false;
            continue;
        }
        if (c == '+' || c == '-') {
            op = (c == '+') ? 1 : -1;
            hasOp = true;
        } else if (c == '(') {
            stack.push_back({0, stack.back().eff * op, op, hasOp});
            op = 1;
            hasOp = false;
        } else {  // ')'
            Frame f = stack.back();
            stack.pop_back();
            stack.back().value += f.op * f.value;
            if (f.hadOp) {
                best = max(best, -2LL * f.eff * f.value);  // viz: close
            }
        }
        i++;
    }
    return stack[0].value + best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    cout << bestAfterOneFlip(s) << "\n";
    return 0;
}
