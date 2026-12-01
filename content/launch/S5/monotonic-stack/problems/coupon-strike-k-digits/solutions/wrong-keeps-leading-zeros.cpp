#include <bits/stdc++.h>
using namespace std;

// Wrong: the stack part is right, but the answer is printed as it is. After striking the 3
// of 3020 it prints 020 instead of 20, and an empty result prints an empty line, not 0.
int main() {
    int t;
    cin >> t;
    while (t--) {
        string s;
        int k;
        cin >> s >> k;
        string st;
        for (char c : s) {
            while (k > 0 && !st.empty() && st.back() > c) {
                st.pop_back();
                k--;
            }
            st.push_back(c);
        }
        st.resize(st.size() - k);
        cout << st << '\n';
    }
    return 0;
}
