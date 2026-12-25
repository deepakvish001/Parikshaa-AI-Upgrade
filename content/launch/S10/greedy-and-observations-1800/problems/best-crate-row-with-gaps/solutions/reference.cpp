#include <bits/stdc++.h>
using namespace std;

// Return the grades of the best choice, or an empty vector when k crates cannot be chosen.
vector<int> bestRow(int k, const vector<int>& a, const vector<int>& d) {
    int n = a.size();
    vector<int> chain(n, 0), after(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) {
        chain[i] = 1 + after[min(n, i + d[i])];  // viz: chain
        after[i] = max(after[i + 1], chain[i]);
    }
    if (after[0] < k) return {};
    vector<vector<int>> ready(k + 1);
    for (int i = 0; i < n; i++) ready[min(k, chain[i])].push_back(i);
    priority_queue<tuple<int, int, int>> heap;
    vector<int> row;
    int start = 0;
    for (int need = k; need >= 1; need--) {
        for (int i : ready[need]) heap.push({a[i], -(i + d[i]), i});
        while (get<2>(heap.top()) < start) heap.pop();
        auto [grade, end, at] = heap.top();
        heap.pop();
        start = -end;
        row.push_back(grade);  // viz: take
    }
    return row;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n), d(n);
    for (int& x : a) cin >> x;
    for (int& x : d) cin >> x;
    vector<int> row = bestRow(k, a, d);
    if (row.empty()) cout << -1;
    for (size_t i = 0; i < row.size(); i++) cout << (i ? " " : "") << row[i];
    cout << '\n';
    return 0;
}
