#include <bits/stdc++.h>
using namespace std;

// Bug: only looks at operators in front of NUMBERS. Changing the operator in front of a whole bracket
// is never tried, although it flips the sign of everything inside.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    vector<array<long long, 2>> st;  // {value, eff}
    vector<int> gops;
    st.push_back({0, 1});
    gops.push_back(1);
    int op = 1;
    bool hasOp = false;
    long long best = 0;
    size_t i = 0;
    while (i < s.size()) {
        char c = s[i];
        if (isdigit((unsigned char)c)) {
            long long v = 0;
            while (i < s.size() && isdigit((unsigned char)s[i])) v = v * 10 + (s[i++] - '0');
            st.back()[0] += op * v;
            if (hasOp) best = max(best, -2LL * st.back()[1] * op * v);
            hasOp = false;
            continue;
        }
        if (c == '+' || c == '-') {
            op = (c == '+') ? 1 : -1;
            hasOp = true;
        } else if (c == '(') {
            st.push_back({0, st.back()[1] * op});
            gops.push_back(op);
            op = 1;
            hasOp = false;
        } else {
            long long v = st.back()[0];
            int o = gops.back();
            st.pop_back();
            gops.pop_back();
            st.back()[0] += o * v;
        }
        i++;
    }
    cout << st[0][0] + best << "\n";
    return 0;
}
