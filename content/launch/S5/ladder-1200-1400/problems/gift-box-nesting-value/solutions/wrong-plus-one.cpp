#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// Wrong: a box with things inside is valued at (inside + 1), "the box itself plus its
// contents", instead of twice the contents.
int main() {
    string s;
    cin >> s;
    vector<long long> st(1, 0);
    for (size_t i = 0; i < s.size(); i++) {
        if (s[i] == '(') {
            st.push_back(0);
        } else {
            long long inside = st.back();
            st.pop_back();
            long long val = (s[i - 1] == '(') ? 1 : (inside + 1) % MOD;
            st.back() = (st.back() + val) % MOD;
        }
    }
    cout << st[0] << '\n';
    return 0;
}
