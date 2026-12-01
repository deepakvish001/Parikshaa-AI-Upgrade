#include <bits/stdc++.h>
using namespace std;

// stack<char>: push an opener, and at a closer look at top() and pop() it.
// top() and pop() on an empty stack are undefined behaviour, so check empty() first.
// pop() returns void: read top() before you pop.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string s, out;
    for (int k = 0; k < t; k++) {
        cin >> s;
        stack<char> st;
        size_t depth = 0;
        bool ok = true;
        for (char c : s) {
            if (c == '(' || c == '[' || c == '{') {
                st.push(c);                                                    // viz: open
                depth = max(depth, st.size());
            } else {
                char want = c == ')' ? '(' : c == ']' ? '[' : '{';
                if (!st.empty() && st.top() == want) {
                    st.pop();                                                  // viz: close
                } else {
                    ok = false;                                                // viz: bad
                    break;
                }
            }
        }
        if (ok && st.empty()) {
            out += "YES " + to_string(depth) + '\n';                           // viz: yes
        } else {
            out += "NO\n";                                                     // viz: no
        }
    }
    cout << out;
    return 0;
}
