#include <bits/stdc++.h>
using namespace std;

// Return true if some pair of brackets in s is useless.
bool uselessPair(const string& s) {
    vector<char> hasOp;
    for (char ch : s) {
        if (ch == '(') {
            hasOp.push_back(0);  // viz: open
        } else if (ch == ')') {
            char inner = hasOp.back();
            hasOp.pop_back();  // viz: close
            if (inner && !hasOp.empty()) hasOp.back() = 1;
            if (!inner) return true;
        } else if ((ch < 'a' || ch > 'z') && !hasOp.empty()) {
            hasOp.back() = 1;  // viz: op
        }
    }
    return false;
}

int main() {
    string s;
    cin >> s;
    cout << (uselessPair(s) ? "yes" : "no") << '\n';
    return 0;
}
