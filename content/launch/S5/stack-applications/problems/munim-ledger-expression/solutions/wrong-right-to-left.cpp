// WRONG: reduces only operators of strictly higher precedence, so equal ones run right to left:
// 10-4-3 becomes 10-(4-3) = 9 instead of 3.
#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// Precedence: unary minus 'u' binds tightest, then '*', then binary '+' and '-'.
int prec(char op) {
    if (op == 'u') return 3;
    if (op == '*') return 2;
    return 1;
}

// Pop one operator and its operand(s), push the result back on nums.
void reduceTop(vector<long long>& nums, vector<char>& ops) {
    char op = ops.back();
    ops.pop_back();
    long long right = nums.back();
    nums.pop_back();
    long long val;
    if (op == 'u') {
        val = (MOD - right) % MOD;
    } else {
        long long left = nums.back();
        nums.pop_back();
        if (op == '+') val = (left + right) % MOD;
        else if (op == '-') val = ((left - right) % MOD + MOD) % MOD;  // C++ % can be negative
        else val = left * right % MOD;                                  // both below 2^30: fits in long long
    }
    nums.push_back(val);
}

long long evaluate(const string& s) {
    vector<long long> nums;  // values, each kept in 0..MOD-1
    vector<char> ops;        // '(' and operators waiting for their right side
    bool expectOperand = true;  // true at the start, after '(' and after any operator
    size_t i = 0, n = s.size();
    while (i < n) {
        char c = s[i];
        if (isdigit((unsigned char)c)) {
            long long v = 0;
            while (i < n && isdigit((unsigned char)s[i])) v = v * 10 + (s[i++] - '0');
            nums.push_back(v % MOD);
            expectOperand = false;
            continue;
        }
        if (c == '(') {
            ops.push_back(c);
        } else if (c == ')') {
            while (ops.back() != '(') reduceTop(nums, ops);
            ops.pop_back();
            expectOperand = false;
        } else if (c == '-' && expectOperand) {
            // A minus where a number should start is unary: a prefix operator, push it and pop nothing.
            ops.push_back('u');
        } else {
            // A binary operator first finishes every waiting operator of the same or higher precedence.
            while (!ops.empty() && ops.back() != '(' && prec(ops.back()) > prec(c)) reduceTop(nums, ops);  // BUG: > instead of >=
            ops.push_back(c);
            expectOperand = true;
        }
        i++;
    }
    while (!ops.empty()) reduceTop(nums, ops);
    long long result = nums.back();
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out, s;
    while (t--) {
        cin >> s;
        out += to_string(evaluate(s));
        out += '\n';
    }
    cout << out;
    return 0;
}
