#include <bits/stdc++.h>
using namespace std;

// Wrong: when the server is idle it jumps to the next arrival but lets in only that ONE job
// and runs it at once. Other jobs that arrive at the same moment, maybe with a higher priority,
// are let in only after the choice is made.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n), d(n);
    vector<int> p(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> d[i] >> p[i];
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return a[x] != a[y] ? a[x] < a[y] : x < y; });
    typedef tuple<int, long long, int> Item;
    priority_queue<Item, vector<Item>, greater<Item>> heap;
    long long t = 0, wait = 0;
    int ptr = 0;
    vector<int> done;
    while ((int)done.size() < n) {
        while (ptr < n && a[order[ptr]] <= t) {
            int j = order[ptr++];
            heap.push({-p[j], a[j], j});
        }
        if (heap.empty()) {
            int j = order[ptr++];
            t = a[j];
            heap.push({-p[j], a[j], j});
        }
        auto [negp, arr, i] = heap.top();
        heap.pop();
        wait += t - a[i];
        t += d[i];
        done.push_back(i + 1);
    }
    for (int i = 0; i < n; i++) cout << done[i] << (i + 1 < n ? ' ' : '\n');
    cout << wait << '\n';
    return 0;
}
