#include <bits/stdc++.h>
using namespace std;

// Nodes 1..n, root 1, 0 means no child. Exchange the two wrong numbers in val.
void repairTree(int n, vector<int>& val, const vector<int>& left, const vector<int>& right) {
    vector<int> stack;
    int x = 1, prev = 0, first = 0, second = 0;
    while (!stack.empty() || x) {
        while (x) {
            stack.push_back(x);
            x = left[x];
        }
        x = stack.back();  // viz: visit
        stack.pop_back();
        if (prev && val[prev] > val[x]) {
            if (!first) first = prev;
            second = x;  // viz: drop
        }
        prev = x;
        x = right[x];
    }
    swap(val[first], val[second]);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> val(n + 1), left(n + 1), right(n + 1);
    for (int i = 1; i <= n; i++) cin >> val[i] >> left[i] >> right[i];
    vector<int> before = val;
    repairTree(n, val, left, right);
    vector<int> moved;
    for (int i = 1; i <= n; i++)
        if (val[i] != before[i]) moved.push_back(val[i]);
    sort(moved.begin(), moved.end());
    for (int v : moved) cout << v << ' ';
    cout << '\n';
    return 0;
}
