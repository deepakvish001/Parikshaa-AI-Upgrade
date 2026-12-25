#include <bits/stdc++.h>
using namespace std;

// orders holds {d, v}. Return the largest total pay.
long long bestProfit(int n, long long p, vector<pair<long long, long long>> orders) {
    sort(orders.begin(), orders.end());
    priority_queue<long long, vector<long long>, greater<long long>> heap;
    long long total = 0;
    for (auto& [d, v] : orders) {
        heap.push(v);  // viz: take
        total += v;
        if ((long long)heap.size() > d - d / p) {
            total -= heap.top();  // viz: drop
            heap.pop();
        }
    }
    return total;
}

int main() {
    int n;
    long long p;
    cin >> n >> p;
    vector<pair<long long, long long>> orders(n);
    for (auto& o : orders) cin >> o.first >> o.second;
    cout << bestProfit(n, p, orders) << '\n';
    return 0;
}
