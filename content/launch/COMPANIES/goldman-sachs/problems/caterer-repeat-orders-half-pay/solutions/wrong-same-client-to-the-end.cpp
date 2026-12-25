#include <bits/stdc++.h>
using namespace std;

// Return the smallest number of orders, or -1.
int fewestOrders(long long money, long long target, const vector<long long>& need, const vector<long long>& pay) {
    vector<pair<long long, long long>> order;
    for (size_t i = 0; i < need.size(); i++) order.push_back({need[i], pay[i]});
    sort(order.begin(), order.end());
    priority_queue<long long> heap;
    size_t nxt = 0;
    int done = 0;
    while (money < target) {
        while (nxt < order.size() && order[nxt].first <= money) heap.push(order[nxt++].second);
        if (heap.empty()) return -1;
        long long best = heap.top();
        heap.pop();
        while (best > 0 && money < target) {
            money += best;
            done++;
            best /= 2;
        }
    }
    return done;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long money, target;
    cin >> n >> money >> target;
    vector<long long> need(n), pay(n);
    for (int i = 0; i < n; i++) cin >> need[i] >> pay[i];
    cout << fewestOrders(money, target, need, pay) << '\n';
    return 0;
}
