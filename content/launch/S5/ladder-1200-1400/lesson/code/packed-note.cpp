#include <bits/stdc++.h>
using namespace std;

// Mixed example 2: open a packed note. "3[ab]" means "ababab", and brackets nest.
// The newest open bracket closes first, so we keep two stacks.

string unpack(const string& s) {
    stack<int> counts;          // the repeat count waiting at each open bracket
    stack<string> before;       // the text built before each open bracket
    string cur;
    int num = 0;
    for (char c : s) {
        if (isdigit(c)) {
            num = num * 10 + (c - '0');        // counts may have more than one digit
        } else if (c == '[') {
            counts.push(num);
            before.push(cur);
            num = 0;
            cur = "";
        } else if (c == ']') {
            if (counts.empty()) return "bad note";   // never call top() on an empty stack
            int k = counts.top(); counts.pop();
            string part = cur;
            cur = before.top(); before.pop();
            for (int r = 0; r < k; r++) cur += part;
        } else {
            cur += c;
        }
    }
    if (!counts.empty()) return "bad note";
    return cur;
}

int main() {
    vector<string> notes = {"3[ab]", "2[x3[y]]z", "a2[b2[c]]d", "10[a]", "2[ab"};
    for (const string& s : notes) {
        string out = unpack(s);
        cout << s << " -> " << out << "\n";
    }
    return 0;
}
