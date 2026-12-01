#include <bits/stdc++.h>
using namespace std;

// kids[v] lists the juniors of v in increasing order.
// Preorder with our own stack (no recursion: the chain can be 10^5 deep): pop a person,
// record the call, push the juniors in DECREASING order so the smallest is on top.
vector<int> callOrder(int n, const vector<vector<int>>& kids) {
    vector<int> order;
    order.reserve(n);
    vector<int> st;
    st.push_back(1);
    while (!st.empty()) {
        int u = st.back();
        st.pop_back();
        order.push_back(u);  // viz: call
        for (int k = (int)kids[u].size() - 1; k >= 0; k--) {
            st.push_back(kids[u][k]);  // viz: push
        }
    }
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<int>> kids(n + 1);
    for (int i = 2; i <= n; i++) {
        int p;
        cin >> p;
        kids[p].push_back(i);  // i grows, so every list is already increasing
    }
    vector<int> order = callOrder(n, kids);
    string out;
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += to_string(order[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
