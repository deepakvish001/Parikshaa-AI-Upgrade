#include <bits/stdc++.h>
using namespace std;

// Wrong: the stack holds int. The operands are small (at most 10000), but a product
// of products passes 2147483647 and wraps around, so big answers come out wrong.
int evaluatePostfix(const vector<string>& tokens) {
    stack<int> st;
    for (const string& tok : tokens) {
        if (tok == "+" || tok == "-" || tok == "*") {
            int b = st.top(); st.pop();
            int a = st.top(); st.pop();
            if (tok == "+") st.push(a + b);
            else if (tok == "-") st.push(a - b);
            else st.push(a * b);
        } else {
            st.push(stoi(tok));
        }
    }
    return st.top();
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int k;
        cin >> k;
        vector<string> tokens(k);
        for (auto& s : tokens) cin >> s;
        cout << evaluatePostfix(tokens) << '\n';
    }
    return 0;
}
