#include <bits/stdc++.h>
using namespace std;

long long bestMoney(const vector<long long>& c, const vector<long long>& p, int k, long long w) {
    int n = c.size();
    // Stalls in order of the money they need, so they unlock one by one as the money grows.
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return c[x] < c[y]; });
    priority_queue<long long> heap;  // profits of unlocked stalls, largest on top
    int ptr = 0;
    for (int r = 0; r < k; r++) {
        // Every stall that needs at most w rupees can be started now.
        while (ptr < n && c[order[ptr]] <= w) {
            int i = order[ptr];
            heap.push(p[i]);  // viz: unlock
            ptr++;
        }
        if (heap.empty()) break;  // nothing can be started, now or later
        long long gain = heap.top();
        heap.pop();
        w += gain;  // viz: run
    }
    return w;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long w;
    cin >> n >> k >> w;
    vector<long long> c(n), p(n);
    for (auto& x : c) cin >> x;
    for (auto& x : p) cin >> x;
    cout << bestMoney(c, p, k, w) << '\n';
    return 0;
}
