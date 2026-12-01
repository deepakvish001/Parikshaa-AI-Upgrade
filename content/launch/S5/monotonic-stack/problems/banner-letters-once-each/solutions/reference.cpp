#include <bits/stdc++.h>
using namespace std;

// last[c]: the last position of letter c. The stack holds the answer so far; a bigger letter on top
// is thrown out for a smaller new letter only if a later copy of it is still coming.
string stallCode(const string& s) {
    int n = s.size();
    vector<int> last(26, -1);
    for (int i = 0; i < n; i++) last[s[i] - 'a'] = i;
    string st;
    vector<bool> used(26, false);
    for (int i = 0; i < n; i++) {
        char c = s[i];
        if (used[c - 'a']) continue;
        while (!st.empty() && st.back() > c && last[st.back() - 'a'] > i) {
            used[st.back() - 'a'] = false;
            st.pop_back();  // viz: pop
        }
        st.push_back(c);
        used[c - 'a'] = true;  // viz: push
    }
    return st;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out, s;
    while (t--) {
        cin >> s;
        out += stallCode(s);
        out += '\n';
    }
    cout << out;
    return 0;
}
