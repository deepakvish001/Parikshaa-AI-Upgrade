#include <bits/stdc++.h>
using namespace std;

// The dry run: check one string and print the stack after every character.
string show(const vector<char>& st) {
    if (st.empty()) return "(empty)";
    return string(st.begin(), st.end());  // bottom on the left, top on the right
}

int main() {
    string s = "[(){}]}";
    cout << "check \"" << s << "\"\n";
    vector<char> st;
    bool ok = true;
    for (int i = 0; i < (int)s.size() && ok; i++) {
        char c = s[i];
        cout << "i=" << i << " '" << c << "': ";
        if (c == '(' || c == '[' || c == '{') {
            st.push_back(c);
            cout << "open, push -> stack " << show(st) << "\n";
        } else {
            char want = (c == ')') ? '(' : (c == ']') ? '[' : '{';
            if (st.empty()) {
                cout << "stack is empty, no opener -> error at " << i << "\n";
                ok = false;
            } else if (st.back() != want) {
                cout << "top '" << st.back() << "' does not match -> error at " << i << "\n";
                ok = false;
            } else {
                st.pop_back();
                cout << "top '" << want << "' matches, pop -> stack " << show(st) << "\n";
            }
        }
    }
    if (ok && !st.empty()) ok = false;
    cout << "result: " << (ok ? "balanced" : "not balanced") << "\n";
}
