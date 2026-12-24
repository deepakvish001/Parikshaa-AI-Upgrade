#include <bits/stdc++.h>
using namespace std;

int kthWeight(int n, const vector<int>& val, const vector<int>& left, const vector<int>& right, int k) {
    vector<int> stack;
    int node = 1;
    while (true) {
        while (node != 0) {
            stack.push_back(node);
            node = left[node];
        }
        node = stack.back();
        stack.pop_back();
        k--;  // viz: take
        if (k == 0) return val[node];
        node = right[node];
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> val(n + 1, 0), left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> val[i] >> left[i] >> right[i];
    int k;
    cin >> k;
    cout << kthWeight(n, val, left, right, k) << '\n';
    return 0;
}
