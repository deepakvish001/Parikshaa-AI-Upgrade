#include <bits/stdc++.h>
using namespace std;

long long evaluatePostfix(const vector<string>& tokens) {
    vector<long long> st;  // the stack of numbers; st.back() is the top
    for (const string& tok : tokens) {
        if (tok == "+" || tok == "-" || tok == "*") {
            long long b = st.back();  // the first pop is the RIGHT operand
            st.pop_back();
            long long a = st.back();  // the second pop is the LEFT operand
            st.pop_back();
            long long r;
            if (tok == "+") r = a + b;
            else if (tok == "-") r = a - b;
            else r = a * b;
            st.push_back(r);  // viz: op
        } else {
            st.push_back(stoll(tok));  // viz: num
        }
    }
    long long ans = st.back();  // viz: done
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int k;
        cin >> k;
        vector<string> tokens(k);
        for (auto& s : tokens) cin >> s;
        out += to_string(evaluatePostfix(tokens));
        out += '\n';
    }
    cout << out;
    return 0;
}
