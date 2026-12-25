#include <bits/stdc++.h>
using namespace std;

// Node 0 means "no node". Return the root of the merged tree.
int mergeTrees(vector<int>& val, vector<int>& left, vector<int>& right, int a, int b) {
    if (a == 0) return b;
    if (b == 0) return a;
    vector<pair<int, int>> todo = {{a, b}};
    while (!todo.empty()) {
        auto [x, y] = todo.back();
        todo.pop_back();
        val[x] += val[y];  // viz: add
        if (left[x] == 0) {
            left[x] = left[y];  // viz: take
        } else if (left[y]) {
            todo.push_back({left[x], left[y]});
        }
        if (right[x] == 0) right[x] = right[y];
        else if (right[y]) todo.push_back({right[x], right[y]});
    }
    return a;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    vector<int> val = {0}, left = {0}, right = {0};
    int roots[2];
    for (int t = 0; t < 2; t++) {
        int k;
        cin >> k;
        int base = (int)val.size() - 1;
        roots[t] = k ? base + 1 : 0;
        for (int i = 0; i < k; i++) {
            int v, l, r;
            cin >> v >> l >> r;
            val.push_back(v);
            left.push_back(l ? base + l : 0);
            right.push_back(r ? base + r : 0);
        }
    }
    int root = mergeTrees(val, left, right, roots[0], roots[1]);
    vector<int> order;
    if (root) order.push_back(root);
    string out;
    for (size_t i = 0; i < order.size(); i++) {
        int node = order[i];
        int l = 0, r = 0;
        if (left[node]) { order.push_back(left[node]); l = (int)order.size(); }
        if (right[node]) { order.push_back(right[node]); r = (int)order.size(); }
        out += to_string(val[node]) + " " + to_string(l) + " " + to_string(r) + "\n";
    }
    cout << order.size() << '\n' << out;
    return 0;
}
