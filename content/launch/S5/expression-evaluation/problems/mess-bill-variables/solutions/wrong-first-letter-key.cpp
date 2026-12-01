#include <bits/stdc++.h>
using namespace std;

int precOf(char op) { return op == '*' ? 2 : 1; }

void applyTop(vector<long long>& nums, vector<char>& ops) {
    char op = ops.back(); ops.pop_back();
    long long b = nums.back(); nums.pop_back();
    long long a = nums.back(); nums.pop_back();
    nums.push_back(op == '+' ? a + b : op == '-' ? a - b : a * b);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    // Mistake: "variables are single letters", so the table is indexed by the first letter only.
    // tea and toast end up in the same cell.
    long long table[26] = {0};
    while (m--) {
        string line;
        cin >> line;
        size_t eq = line.find('=');
        string s = line.substr(eq + 1);
        vector<long long> nums;
        vector<char> ops;
        size_t i = 0, n = s.size();
        while (i < n) {
            char c = s[i];
            if (isalnum((unsigned char)c)) {
                size_t j = i;
                while (j < n && isalnum((unsigned char)s[j])) j++;
                if (isdigit((unsigned char)c)) nums.push_back(stoll(s.substr(i, j - i)));
                else nums.push_back(table[c - 'a']);
                i = j;
                continue;
            }
            if (c == '(') ops.push_back(c);
            else if (c == ')') {
                while (ops.back() != '(') applyTop(nums, ops);
                ops.pop_back();
            } else {
                while (!ops.empty() && ops.back() != '(' && precOf(ops.back()) >= precOf(c)) applyTop(nums, ops);
                ops.push_back(c);
            }
            i++;
        }
        while (!ops.empty()) applyTop(nums, ops);
        table[line[0] - 'a'] = nums.back();
        cout << nums.back() << '\n';
    }
    return 0;
}
