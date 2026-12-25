#include <bits/stdc++.h>
using namespace std;

// count[i] pieces worth price[i] each. Return the smallest total value that must be taken out.
long long leastLoss(const vector<int>& count_, const vector<int>& price) {
    int n = count_.size();
    vector<int> order(n);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int a, int b) { return count_[a] > count_[b]; });
    priority_queue<pair<int, int>> heap;
    long long lost = 0;
    int at = 0, level = count_[order[0]];
    while (level > 0 && (at < n || !heap.empty())) {
        if (heap.empty() && count_[order[at]] < level) level = count_[order[at]];
        while (at < n && count_[order[at]] >= level) {
            heap.push({price[order[at]], count_[order[at]]});  // viz: push
            at++;
        }
        auto [cost, have] = heap.top();
        heap.pop();
        lost += (long long)cost * (have - level);  // viz: pop
        level--;
    }
    while (!heap.empty()) {
        lost += (long long)heap.top().first * heap.top().second;  // viz: empty
        heap.pop();
    }
    for (; at < n; at++) lost += (long long)price[order[at]] * count_[order[at]];
    return lost;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> c(n), p(n);
    for (int& x : c) cin >> x;
    for (int& x : p) cin >> x;
    cout << leastLoss(c, p) << '\n';
    return 0;
}
