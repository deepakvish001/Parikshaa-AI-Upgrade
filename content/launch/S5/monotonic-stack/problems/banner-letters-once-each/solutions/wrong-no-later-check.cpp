#include <bits/stdc++.h>
using namespace std;

// Pops a bigger letter for a smaller one without checking that a later copy of it is still coming,
// so the letter can disappear from the code for good.
string stallCode(const string& s) {
    string st;
    vector<bool> used(26, false);
    for (char c : s) {
        if (used[c - 'a']) continue;
        while (!st.empty() && st.back() > c) {
            used[st.back() - 'a'] = false;
            st.pop_back();
        }
        st.push_back(c);
        used[c - 'a'] = true;
    }
    return st;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string s;
    while (t--) {
        cin >> s;
        cout << stallCode(s) << '\n';
    }
    return 0;
}
