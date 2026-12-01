#include <bits/stdc++.h>
using namespace std;

// Wrong: after buying from a stall it puts the stall back with the SAME price,
// forgetting that the next laddoo there costs d[i] more.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> a(n), d(n);
    for (auto& x : a) cin >> x;
    for (auto& x : d) cin >> x;
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    for (int i = 0; i < n; i++) heap.push({a[i], i});
    long long total = 0;
    for (int step = 0; step < k; step++) {
        auto [price, i] = heap.top();
        heap.pop();
        total += price;
        heap.push({price, i});
    }
    cout << total << '\n';
    return 0;
}
