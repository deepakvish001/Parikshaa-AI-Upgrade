#include <bits/stdc++.h>
using namespace std;

// Wrong: unlocks a stall only when Anaya has MORE than it needs (c < w), but the supplier
// accepts exactly c rupees too (c <= w).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long w;
    cin >> n >> k >> w;
    vector<long long> c(n), p(n);
    for (auto& x : c) cin >> x;
    for (auto& x : p) cin >> x;
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return c[x] < c[y]; });
    priority_queue<long long> heap;
    int ptr = 0;
    for (int r = 0; r < k; r++) {
        while (ptr < n && c[order[ptr]] < w) heap.push(p[order[ptr++]]);
        if (heap.empty()) break;
        w += heap.top();
        heap.pop();
    }
    cout << w << '\n';
    return 0;
}
