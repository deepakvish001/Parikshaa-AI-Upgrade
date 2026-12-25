#include <bits/stdc++.h>
using namespace std;

long long cheapestRush(int n, const vector<int>& t, const vector<int>& d, const vector<int>& r, const vector<int>& c) {
    vector<int> order(n);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int a, int b) { return d[a] < d[b]; });
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap;
    long long now = 0;
    int money = 0;
    for (int i : order) {
        now += t[i];
        heap.push({c[i], r[i]});  // viz: push
        while (now > d[i]) {
            if (heap.empty()) return -1;
            auto [price, can] = heap.top();
            heap.pop();
            long long cut = min((long long)can, now - d[i]);
            now -= cut;
            money += cut * price;  // viz: cut
            if (can > cut) heap.push({price, (int)(can - cut)});
        }
    }
    return money;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n), d(n), r(n), c(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> d[i] >> r[i] >> c[i];
    cout << cheapestRush(n, t, d, r, c) << '\n';
    return 0;
}
