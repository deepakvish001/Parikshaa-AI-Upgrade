#include <bits/stdc++.h>
using namespace std;

// Return the single character that the rule gives.
char readCard(const string& rule) {
    vector<char> st;
    for (int i = (int)rule.size() - 1; i >= 0; i--) {
        char ch = rule[i];
        if (!st.empty() && st.back() == '?') {
            st.pop_back();
            char yes = st.back();
            st.pop_back();
            st.pop_back();
            char no = st.back();
            st.pop_back();
            st.push_back(ch == 'T' ? yes : no);  // viz: pick
        } else {
            st.push_back(ch);  // viz: push
        }
    }
    return st.back();
}

int main() {
    string rule;
    cin >> rule;
    cout << readCard(rule) << '\n';
    return 0;
}
