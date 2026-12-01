#include <bits/stdc++.h>
using namespace std;

// Bug: runs the stack from the right end of the row. That kneads the RIGHTMOST equal pair first, so
// 2 2 2 becomes 2 4 instead of 4 2.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> w(n);
    for (auto& v : w) cin >> v;
    vector<long long> st;
    for (int i = n - 1; i >= 0; i--) {
        st.push_back(w[i]);
        while (st.size() >= 2 && st[st.size() - 1] == st[st.size() - 2]) {
            long long top = st.back();
            st.pop_back();
            st.back() = top * 2;
        }
    }
    reverse(st.begin(), st.end());
    cout << st.size() << "\n";
    for (size_t i = 0; i < st.size(); i++) cout << (i ? " " : "") << st[i];
    cout << "\n";
    return 0;
}
