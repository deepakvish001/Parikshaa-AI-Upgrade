#include <bits/stdc++.h>
using namespace std;

// digit is indexed 1..n; up[i] is the box before box i, for i = 2..n. Return the count.
int mirrorTrails(int n, const vector<int>& digit, const vector<int>& up) {
    vector<int> first(n + 1, 0), after(n + 1, 0);
    for (int box = 2; box <= n; box++) {
        after[box] = first[up[box]];
        first[up[box]] = box;
    }
    int total = 0;
    vector<pair<int, int>> todo = {{1, 0}};
    while (!todo.empty()) {
        auto [box, before] = todo.back();
        todo.pop_back();
        int mask = before ^ (1 << digit[box]);  // viz: visit
        if (!first[box] && mask && !(mask & (mask - 1))) {
            total++;  // viz: mirror
        }
        for (int child = first[box]; child; child = after[child]) todo.push_back({child, mask});
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> digit(n + 1, 0), up(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> digit[i];
    for (int i = 2; i <= n; i++) cin >> up[i];
    cout << mirrorTrails(n, digit, up) << '\n';
    return 0;
}
