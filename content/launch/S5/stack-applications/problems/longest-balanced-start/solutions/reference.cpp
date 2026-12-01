#include <bits/stdc++.h>
using namespace std;

// For a closer, the opener it needs; 0 for an opener.
char needOf(char c) {
    if (c == ')') return '(';
    if (c == ']') return '[';
    if (c == '}') return '{';
    if (c == '>') return '<';
    return 0;
}

int longestBalancedPrefix(const string& s) {
    vector<char> st;  // openers that are still waiting for their closer; st.back() is the newest
    int best = 0;     // the longest balanced prefix found so far
    for (int i = 0; i < (int)s.size(); i++) {
        char c = s[i];
        char need = needOf(c);
        if (need == 0) {
            st.push_back(c);  // viz: push
        } else {
            // Check empty() first: back() on an empty vector is undefined behaviour.
            if (st.empty() || st.back() != need) {
                break;  // viz: fail
            }
            st.pop_back();  // viz: pop
            if (st.empty()) {
                best = i + 1;  // viz: whole
            }
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string s;
        cin >> s;
        out += to_string(longestBalancedPrefix(s));
        out += '\n';
    }
    cout << out;
    return 0;
}
