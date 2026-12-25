#include <bits/stdc++.h>
using namespace std;

// Return the remaining numbers in top-first order.
vector<int> removeStaff(int n, vector<int> val, vector<int> left, vector<int> right, const vector<int>& leavers) {
    int root = 1;
    for (int x : leavers) {
        int above = 0, node = root;
        while (node && val[node] != x) {
            above = node;
            node = x < val[node] ? left[node] : right[node];
        }
        if (!node) continue;
        if (left[node] && right[node]) {
            int lowUp = node, low = left[node];
            while (right[low]) {
                lowUp = low;
                low = right[low];
            }
            int highUp = node, high = right[node];
            while (left[high]) {
                highUp = high;
                high = left[high];
            }
            bool takeLow = x - val[low] <= val[high] - x;
            int pick = takeLow ? low : high;
            val[node] = val[pick];
            above = takeLow ? lowUp : highUp;
            node = pick;
        }
        int child = left[node] ? left[node] : right[node];  // viz: unlink
        if (!above) root = child;
        else if (left[above] == node) left[above] = child;
        else right[above] = child;
    }
    vector<int> order, todo;
    if (root) todo.push_back(root);
    while (!todo.empty()) {
        int u = todo.back();
        todo.pop_back();
        order.push_back(val[u]);
        if (right[u]) todo.push_back(right[u]);
        if (left[u]) todo.push_back(left[u]);
    }
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> val(n + 1, 0), left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> val[i] >> left[i] >> right[i];
    int q;
    cin >> q;
    vector<int> leavers(q);
    for (int& x : leavers) cin >> x;
    vector<int> order = removeStaff(n, val, left, right, leavers);
    if (order.empty()) cout << -1;
    for (int v : order) cout << v << ' ';
    cout << '\n';
    return 0;
}
