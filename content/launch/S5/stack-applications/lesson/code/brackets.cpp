#include <bits/stdc++.h>
using namespace std;

// Check that every bracket ( ) [ ] { } is closed by the same kind, in the right order.
// Other characters are skipped. Returns "balanced" or the first failure found.
string check(const string& s) {
    vector<char> st;  // the openers that are still waiting for their closer
    for (int i = 0; i < (int)s.size(); i++) {
        char c = s[i];
        if (c == '(' || c == '[' || c == '{') {
            st.push_back(c);
        } else if (c == ')' || c == ']' || c == '}') {
            char want = (c == ')') ? '(' : (c == ']') ? '[' : '{';
            if (st.empty())  // failure 1: a closer with nothing open
                return "error at " + to_string(i) + ": '" + c + "' has no opener";
            if (st.back() != want)  // failure 2: the wrong kind is on top
                return "error at " + to_string(i) + ": '" + c + "' does not match '" + st.back() + "'";
            st.pop_back();
        }
    }
    if (!st.empty())  // failure 3: openers left at the end
        return "error at end: " + to_string(st.size()) + " opener(s) never closed, top is '" + st.back() + "'";
    return "balanced";
}

int main() {
    vector<string> tests = {"{[()()]}", "a(b[c]{d}e)f", "", "([)]", "())", "(()", "}{", "((("};
    for (const string& s : tests) cout << "\"" << s << "\" -> " << check(s) << "\n";

    // 300000 levels of nesting: a loop with our own stack has no depth limit
    string deep = string(150000, '(') + string(150000, '[') + string(150000, ']') + string(150000, ')');
    cout << "deep, length " << deep.size() << " -> " << check(deep) << "\n";
    deep.back() = ']';
    cout << "deep, last char changed -> " << check(deep) << "\n";
}
