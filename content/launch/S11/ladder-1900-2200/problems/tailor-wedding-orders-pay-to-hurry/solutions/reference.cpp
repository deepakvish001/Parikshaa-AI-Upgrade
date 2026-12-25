#include <bits/stdc++.h>
using namespace std;

long long minPayment(int n, int E, int e, const vector<int>& a, const vector<int>& b, const vector<int>& d, const vector<int>& c) {
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return d[x] < d[y]; });
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap;
    long long time = 0, cost = 0, early = 0;
    for (int i : order) {
        time += a[i];  // viz: order
        if (a[i] > b[i]) heap.push({c[i], a[i] - b[i]});
        while (time > d[i]) {
            if (early < E && (heap.empty() || (early + 1) * e < heap.top().first)) {
                long long count = min<long long>(E - early, time - d[i]);
                if (!heap.empty()) count = min<long long>(count, heap.top().first / e - early);
                cost += e * count * (2 * early + count + 1) / 2;
                early += count;
                time -= count;
                continue;
            }
            if (heap.empty()) return -1;
            auto [price, room] = heap.top();
            heap.pop();
            int take = (int)min<long long>(room, time - d[i]);
            time -= take;
            cost += (long long)take * price;
            if (take < room) heap.push({price, room - take});
        }
    }
    return cost;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, E, e;
    cin >> n >> E >> e;
    vector<int> a(n), b(n), d(n), c(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i] >> d[i] >> c[i];
    cout << minPayment(n, E, e, a, b, d, c) << '\n';
    return 0;
}
