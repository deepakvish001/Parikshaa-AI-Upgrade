#include <bits/stdc++.h>
using namespace std;

// The row left of the current lump never has two equal neighbours, so the leftmost equal pair is
// always "the newest lump and the one just before it". A stack keeps that left part.
vector<long long> kneadAll(const vector<long long>& w) {
    vector<long long> st;
    for (long long x : w) {
        st.push_back(x);  // viz: push
        while (st.size() >= 2 && st[st.size() - 1] == st[st.size() - 2]) {
            long long top = st.back();
            st.pop_back();
            st.back() = top * 2;  // viz: knead
        }
    }
    return st;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> w(n);
    for (auto& v : w) cin >> v;
    vector<long long> res = kneadAll(w);
    string out = to_string(res.size()) + "\n";
    for (size_t i = 0; i < res.size(); i++) {
        if (i) out += ' ';
        out += to_string(res[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
