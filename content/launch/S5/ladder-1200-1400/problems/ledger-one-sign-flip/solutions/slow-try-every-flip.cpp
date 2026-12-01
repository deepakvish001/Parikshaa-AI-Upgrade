#include <bits/stdc++.h>
using namespace std;

// Correct but slow: changes each operator in turn and evaluates the whole line again. With 10^5
// operators in a line of 2 * 10^5 characters that is about 2 * 10^10 character steps.
long long evaluate(const string& s) {
    vector<pair<long long, int>> st;  // (value so far, pending sign)
    st.push_back({0, 1});
    size_t i = 0;
    while (i < s.size()) {
        char c = s[i];
        if (isdigit((unsigned char)c)) {
            long long v = 0;
            while (i < s.size() && isdigit((unsigned char)s[i])) v = v * 10 + (s[i++] - '0');
            st.back().first += st.back().second * v;
            continue;
        }
        if (c == '+') st.back().second = 1;
        else if (c == '-') st.back().second = -1;
        else if (c == '(') st.push_back({0, 1});
        else {
            long long v = st.back().first;
            st.pop_back();
            st.back().first += st.back().second * v;
        }
        i++;
    }
    return st[0].first;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    long long best = evaluate(s);
    for (size_t k = 0; k < s.size(); k++) {
        if (s[k] == '+' || s[k] == '-') {
            char old = s[k];
            s[k] = (old == '+') ? '-' : '+';
            best = max(best, evaluate(s));
            s[k] = old;
        }
    }
    cout << best << "\n";
    return 0;
}
