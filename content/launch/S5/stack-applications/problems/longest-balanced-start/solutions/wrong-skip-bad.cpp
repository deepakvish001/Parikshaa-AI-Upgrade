#include <bits/stdc++.h>
using namespace std;

// Wrong: a closer that does not match is skipped instead of ending the search.
// But a prefix that contains a bad closer can never be balanced, so later
// "balanced" points are not real: "(]()" gives 4 instead of 0.
char needOf(char c) {
    if (c == ')') return '(';
    if (c == ']') return '[';
    if (c == '}') return '{';
    if (c == '>') return '<';
    return 0;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string s;
        cin >> s;
        vector<char> st;
        int best = 0;
        for (int i = 0; i < (int)s.size(); i++) {
            char need = needOf(s[i]);
            if (need == 0) {
                st.push_back(s[i]);
            } else {
                if (st.empty() || st.back() != need) continue;
                st.pop_back();
                if (st.empty()) best = i + 1;
            }
        }
        cout << best << '\n';
    }
    return 0;
}
