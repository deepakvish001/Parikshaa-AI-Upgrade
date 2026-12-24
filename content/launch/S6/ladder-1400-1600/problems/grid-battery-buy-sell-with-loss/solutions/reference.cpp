#include <bits/stdc++.h>
using namespace std;

long long bestProfit(long long f, const vector<long long>& price) {
    priority_queue<long long, vector<long long>, greater<long long>> heap;
    long long profit = 0;
    for (long long p : price) {
        if (!heap.empty() && heap.top() < p - f) {
            profit += p - f - heap.top();  // viz: sell
            heap.pop();
            heap.push(p - f);
        }
        heap.push(p);  // viz: keep
    }
    return profit;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long f;
    cin >> n >> f;
    vector<long long> price(n);
    for (auto& p : price) cin >> p;
    cout << bestProfit(f, price) << '\n';
    return 0;
}
