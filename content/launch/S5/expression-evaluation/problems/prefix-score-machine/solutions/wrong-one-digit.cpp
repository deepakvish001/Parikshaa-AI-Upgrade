#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    int t = stoi(line);
    while (t--) {
        getline(cin, line);
        vector<long long> stk;
        // Mistake: walks the line character by character, so 25 is read as 2 and 5.
        for (int i = (int)line.size() - 1; i >= 0; i--) {
            char c = line[i];
            if (c == ' ') continue;
            if (c == '+' || c == '-' || c == '*') {
                long long a = stk.back(); stk.pop_back();
                long long b = stk.back(); stk.pop_back();
                stk.push_back(c == '+' ? a + b : c == '-' ? a - b : a * b);
            } else {
                stk.push_back(c - '0');
            }
        }
        cout << stk.back() << '\n';
    }
    return 0;
}
