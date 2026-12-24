#include <bits/stdc++.h>
using namespace std;

// need[s] for s = 1..m. Return the series left on the cart, bottom first.
vector<int> leftOnCart(int n, int m, const vector<int>& need, const vector<int>& book) {
    vector<pair<int, int>> stack;
    for (int s : book) {
        if (!stack.empty() && stack.back().first == s) {
            stack.back().second++;  // viz: more
        } else {
            stack.push_back({s, 1});  // viz: put
        }
        if (stack.back().second == need[s]) {
            stack.pop_back();  // viz: lift
        }
    }
    vector<int> left;
    for (auto& [s, together] : stack) left.insert(left.end(), together, s);
    return left;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> need(m + 1, 0), book(n);
    for (int s = 1; s <= m; s++) cin >> need[s];
    for (int& s : book) cin >> s;
    vector<int> left = leftOnCart(n, m, need, book);
    cout << left.size() << '\n';
    for (size_t i = 0; i < left.size(); i++) cout << left[i] << (i + 1 < left.size() ? ' ' : '\n');
    return 0;
}
