#include <bits/stdc++.h>
using namespace std;

// Wrong: when the best kind equals the one just placed, it takes the second best,
// but forgets to put the best kind back into the heap. Those plates are lost, and the
// row comes out too short (or a later spot finds nothing and prints -1).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    priority_queue<pair<int, int>> heap;
    for (int k = 0; k < n; k++) {
        int x;
        cin >> x;
        heap.push({x, -k});
    }
    vector<int> row;
    int prev = -1;
    while (!heap.empty()) {
        auto [left, negk] = heap.top();
        heap.pop();
        int k = -negk;
        if (k == prev) {
            if (heap.empty()) {
                cout << -1 << '\n';
                return 0;
            }
            auto second = heap.top();
            heap.pop();
            left = second.first;
            k = -second.second;
        }
        row.push_back(k + 1);
        if (left - 1 > 0) heap.push({left - 1, -k});
        prev = k;
    }
    for (size_t i = 0; i < row.size(); i++) cout << row[i] << (i + 1 < row.size() ? ' ' : '\n');
    return 0;
}
