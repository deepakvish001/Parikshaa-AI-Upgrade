#include <bits/stdc++.h>
using namespace std;

// Return {count, smallest node}.
pair<int, int> suspects(int n, const vector<int>& val, const vector<int>& left, const vector<int>& right) {
    vector<int> order, stack;
    int node = 1;
    while (!stack.empty() || node) {
        while (node) {
            stack.push_back(node);
            node = left[node];
        }
        node = stack.back();
        stack.pop_back();
        order.push_back(node);
        node = right[node];
    }
    vector<int> a = {0};
    for (int u : order) a.push_back(val[u]);
    a.push_back(1000000001);
    int total = 0;
    for (int i = 1; i < n; i++) total += a[i] >= a[i + 1];
    if (total == 0) return {0, 0};
    int count = 0, best = n + 1;
    for (int p = 1; p <= n; p++) {
        int near = (p > 1 && a[p - 1] >= a[p]) + (p < n && a[p] >= a[p + 1]);
        if (near == total && a[p + 1] - a[p - 1] >= 2) {  // viz: test
            count++;
            best = std::min(best, order[p - 1]);
        }
    }
    if (count == 0) return {-1, -1};
    return {count, best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> val(n + 1, 0), left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> val[i] >> left[i] >> right[i];
    auto [count, best] = suspects(n, val, left, right);
    cout << count << ' ' << best << '\n';
    return 0;
}
