#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

long long boxValue(const string& s) {
    // st[k] is the value collected so far inside the k-th box that is still open;
    // st[0] is the table itself (the whole row of outer boxes).
    vector<long long> st;
    st.push_back(0);
    for (size_t i = 0; i < s.size(); i++) {
        if (s[i] == '(') {
            st.push_back(0);  // viz: open
        } else {
            long long inside = st.back();
            st.pop_back();
            long long val;
            if (s[i - 1] == '(') val = 1;  // an empty box: worth 1 rupee
            else val = 2 * inside % MOD;  // a box with things in it: twice what is inside
            st.back() = (st.back() + val) % MOD;  // viz: close
        }
    }
    return st[0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    cout << boxValue(s) << '\n';
    return 0;
}
