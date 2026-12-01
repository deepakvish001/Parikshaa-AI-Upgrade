#include <bits/stdc++.h>
using namespace std;

// Helpers from the weakest up. Before a helper chooses, every chore he is strong enough for
// goes into a max-heap of pay; he takes the best-paying one. Stronger helpers can still do
// every chore left in the heap, so nothing is lost by waiting.
long long bestPay(const vector<int>& r, const vector<int>& p, vector<int> s) {
    int n = r.size();
    vector<pair<int, int>> chores(n);
    for (int i = 0; i < n; i++) chores[i] = {r[i], p[i]};
    sort(chores.begin(), chores.end());
    sort(s.begin(), s.end());
    priority_queue<int> heap;
    long long total = 0;
    int i = 0;
    for (int strength : s) {
        while (i < n && chores[i].first <= strength) {
            heap.push(chores[i].second);  // viz: push
            i++;
        }
        if (!heap.empty()) {
            int got = heap.top();
            heap.pop();
            total += got;  // viz: take
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> r(n), p(n), s(m);
    for (auto& x : r) cin >> x;
    for (auto& x : p) cin >> x;
    for (auto& x : s) cin >> x;
    cout << bestPay(r, p, s) << "\n";
    return 0;
}
