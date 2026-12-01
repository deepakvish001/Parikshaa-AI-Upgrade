#include <bits/stdc++.h>
using namespace std;

// * binds tighter than + and -; operators of one level go left to right.
int precOf(char op) { return op == '*' ? 2 : 1; }

void applyTop(vector<long long>& nums, vector<char>& ops) {
    // Pop one operator and its two values (right first), push the result.
    char op = ops.back(); ops.pop_back();
    long long b = nums.back(); nums.pop_back();
    long long a = nums.back(); nums.pop_back();
    long long val;
    if (op == '+') val = a + b;
    else if (op == '-') val = a - b;
    else val = a * b;
    nums.push_back(val);  // viz: reduce
}

long long runLine(const string& line, unordered_map<string, long long>& table) {
    size_t eq = line.find('=');
    string name = line.substr(0, eq);
    string s = line.substr(eq + 1);
    vector<long long> nums;  // values waiting for an operator
    vector<char> ops;        // '(' and operators waiting for their right side
    size_t i = 0, n = s.size();
    while (i < n) {
        char c = s[i];
        if (isalnum((unsigned char)c)) {
            // Read the whole token: every digit of a number, every letter of a name.
            size_t j = i;
            while (j < n && isalnum((unsigned char)s[j])) j++;
            string tok = s.substr(i, j - i);
            nums.push_back(isdigit((unsigned char)c) ? stoll(tok) : table.at(tok));
            i = j;
            continue;
        }
        if (c == '(') {
            ops.push_back(c);
        } else if (c == ')') {
            while (ops.back() != '(') applyTop(nums, ops);
            ops.pop_back();
        } else {
            // Finish every waiting operator of the same or higher level first (left to right).
            while (!ops.empty() && ops.back() != '(' && precOf(ops.back()) >= precOf(c)) applyTop(nums, ops);
            ops.push_back(c);
        }
        i++;
    }
    while (!ops.empty()) applyTop(nums, ops);
    long long value = nums.back();
    // Store only after the whole right side is done: x=x+1 uses the old x.
    table[name] = value;  // viz: assign
    return value;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    unordered_map<string, long long> table;
    table.reserve(1 << 16);
    string line, out;
    for (int q = 0; q < m; q++) {
        cin >> line;
        out += to_string(runLine(line, table));
        out += '\n';
    }
    cout << out;
    return 0;
}
