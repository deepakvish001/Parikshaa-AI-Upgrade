#include <bits/stdc++.h>
using namespace std;

// Bug: matches every closer correctly, but forgets to check that the stack is empty at the
// end. An opener that is never closed stays on the stack, and "((" prints YES 2.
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
                st.push(c);
                depth = max(depth, st.size());
            } else {
                char want = c == ')' ? '(' : c == ']' ? '[' : '{';
                if (!st.empty() && st.top() == want) st.pop();
                else { ok = false; break; }
            }
        }
        out += ok ? "YES " + to_string(depth) + '\n' : string("NO\n");
    }
    cout << out;
    return 0;
}
