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
        long long best = 0;
        size_t at = 0;
        for (size_t i = 0; i < order.size(); i++)
            if (order[i].first <= money && order[i].second > best) { best = order[i].second; at = i; }
        if (best == 0) return -1;
        money += best;
        done++;
        order[at].second /= 2;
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
