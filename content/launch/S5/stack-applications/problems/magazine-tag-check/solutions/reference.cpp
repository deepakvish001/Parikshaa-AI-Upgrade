#include <bits/stdc++.h>
using namespace std;

// tokens are like "<poem>" (an opening tag) or "</poem>" (a closing tag).
// Return "OK d" with d the deepest nesting, or "BAD i" with i the 1-based position of the
// first mistake (tokens.size() + 1 if some tags are still open at the end).
string checkTags(const vector<string>& tokens) {
    vector<string> st;  // names of the open tags; st.back() is the newest
    int depth = 0;      // the deepest nesting seen so far
    for (int k = 0; k < (int)tokens.size(); k++) {
        const string& tok = tokens[k];
        if (tok[1] != '/') {
            string name = tok.substr(1, tok.size() - 2);
            st.push_back(name);
            depth = max(depth, (int)st.size());  // viz: open
        } else {
            string name = tok.substr(2, tok.size() - 3);
            if (st.empty() || st.back() != name) {
                return "BAD " + to_string(k + 1);  // viz: bad
            }
            st.pop_back();  // viz: close
        }
    }
    if (!st.empty()) {
        return "BAD " + to_string(tokens.size() + 1);  // viz: left
    }
    return "OK " + to_string(depth);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int m;
        cin >> m;
        vector<string> tokens(m);
        for (auto& s : tokens) cin >> s;
        out += checkTags(tokens);
        out += '\n';
    }
    cout << out;
    return 0;
}
