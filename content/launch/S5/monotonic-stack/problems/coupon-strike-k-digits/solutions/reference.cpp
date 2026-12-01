#include <bits/stdc++.h>
using namespace std;

// Strike out exactly k digits of s so that the digits left, read in order, make the
// smallest number. Leading zeros are dropped; nothing left (or only zeros) is "0".
string smallestAfterStrike(const string& s, int k) {
    string st;  // the digits we keep so far; while strikes are left, they never go down
    for (char c : s) {
        // A bigger digit before a smaller one: striking the bigger one makes the number smaller.
        while (k > 0 && !st.empty() && st.back() > c) {
            st.pop_back();
            k--;  // viz: strike
        }
        st.push_back(c);  // viz: keep
    }
    if (k > 0) {
        // The kept digits never go down, so the biggest ones are at the end: strike the last k.
        st.resize(st.size() - k);
    }
    size_t first = 0;
    while (first < st.size() && st[first] == '0') first++;
    if (first == st.size()) return "0";
    return st.substr(first);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string s;
        int k;
        cin >> s >> k;
        out += smallestAfterStrike(s, k);
        out += '\n';
    }
    cout << out;
    return 0;
}
