#include <bits/stdc++.h>
using namespace std;

int wrongBoards(int n, const vector<int>& val, const vector<int>& left, const vector<int>& right) {
    int total = 0;
    vector<array<int, 3>> todo = {{1, 0, 1000000001}};
    while (!todo.empty()) {
        auto [node, low, high] = todo.back();
        todo.pop_back();
        if (val[node] <= low || val[node] >= high) {  // viz: check
            total++;
        }
        if (left[node]) todo.push_back({left[node], low, std::min(high, val[node])});
        if (right[node]) todo.push_back({right[node], std::max(low, val[node]), high});
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> val(n + 1, 0), left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> val[i] >> left[i] >> right[i];
    cout << wrongBoards(n, val, left, right) << '\n';
    return 0;
}
