#include <bits/stdc++.h>
using namespace std;

// Wrong: when nobody is waiting, the clock moves forward by 1 and checks again,
// instead of jumping straight to the next arrival. With gaps of up to 10^9 time units
// between jobs, that is up to 10^9 empty loop rounds.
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
            t++;
            continue;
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
