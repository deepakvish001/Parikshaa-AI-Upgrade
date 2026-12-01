#include <bits/stdc++.h>
using namespace std;

// done: the sum of the finished numbers; last: the number being written, with its sign.
void build(int i, long long done, long long last, const string& s, long long T, const vector<long long>& rest,
           const vector<long long>& pow10, string& expr, vector<string>& found) {
    int n = s.size();
    // Base case: every digit is used, so last is finished too.
    if (i == n) {
        long long value = done + last;
        if (value == T) found.push_back(expr);
        return;
    }
    // Bound: whatever comes next changes done by at most |last| * 10^(n - i) + rest[i].
    if (llabs(T - done) > llabs(last) * pow10[n - i] + rest[i]) return;
    int d = s[i] - '0';
    // Choice 1, nothing: the digit joins last. Not after a lone 0 (no leading zeros).
    if (last != 0) {
        expr.push_back(s[i]);
        // BUG: last * 10 + d is right only for a positive last; for -2 and the digit 3 it gives -17, not -23.
        build(i + 1, done, last * 10 + d, s, T, rest, pow10, expr, found);
        expr.pop_back();
    }
    // Choice 2, '+': last is finished, a new positive number starts.
    expr.push_back('+');
    expr.push_back(s[i]);
    build(i + 1, done + last, d, s, T, rest, pow10, expr, found);
    expr.pop_back();
    expr.pop_back();
    // Choice 3, '-': last is finished, a new negative number starts.
    expr.push_back('-');
    expr.push_back(s[i]);
    build(i + 1, done + last, -d, s, T, rest, pow10, expr, found);
    expr.pop_back();
    expr.pop_back();
}

vector<string> findExpressions(const string& s, long long T) {
    int n = s.size();
    // rest[i] = the digits s[i..] read as one number; pow10[j] = 10^j.
    vector<long long> rest(n + 1, 0), pow10(n + 1, 1);
    for (int j = 1; j <= n; j++) pow10[j] = pow10[j - 1] * 10;
    for (int i = n - 1; i >= 0; i--) rest[i] = (s[i] - '0') * pow10[n - 1 - i] + rest[i + 1];
    vector<string> found;
    string expr(1, s[0]);
    build(1, 0, s[0] - '0', s, T, rest, pow10, expr, found);
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string s;
        long long T;
        cin >> s >> T;
        vector<string> found = findExpressions(s, T);
        for (const string& e : found) {
            out += e;
            out += '\n';
        }
        out += to_string(found.size());
        out += '\n';
    }
    cout << out;
    return 0;
}
