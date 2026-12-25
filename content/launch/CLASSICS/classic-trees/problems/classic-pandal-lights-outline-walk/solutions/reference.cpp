#include <bits/stdc++.h>
using namespace std;

// Vectors use places 1..n. Return the lamp numbers on the outline.
vector<int> treeOutline(const vector<int>& val, const vector<int>& lc, const vector<int>& rc) {
    auto leaf = [&](int v) { return !lc[v] && !rc[v]; };
    vector<int> out{val[1]};
    if (leaf(1)) return out;
    for (int v = lc[1]; v && !leaf(v); v = lc[v] ? lc[v] : rc[v]) {
        out.push_back(val[v]);  // viz: left
    }
    vector<int> st{1};
    while (!st.empty()) {
        int v = st.back();
        st.pop_back();
        if (leaf(v)) {
            out.push_back(val[v]);  // viz: leaf
            continue;
        }
        if (rc[v]) st.push_back(rc[v]);
        if (lc[v]) st.push_back(lc[v]);
    }
    vector<int> side;
    for (int v = rc[1]; v && !leaf(v); v = rc[v] ? rc[v] : lc[v]) {
        side.push_back(val[v]);  // viz: right
    }
    out.insert(out.end(), side.rbegin(), side.rend());
    return out;
}

int main() {
    int n;
    cin >> n;
    vector<int> val(n + 1), lc(n + 1), rc(n + 1);
    for (int i = 1; i <= n; i++) cin >> val[i] >> lc[i] >> rc[i];
    for (int x : treeOutline(val, lc, rc)) cout << x << ' ';
    cout << '\n';
    return 0;
}
