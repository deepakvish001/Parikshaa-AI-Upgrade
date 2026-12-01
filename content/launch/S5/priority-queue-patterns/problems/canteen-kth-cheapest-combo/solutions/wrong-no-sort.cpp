#include <bits/stdc++.h>
using namespace std;

// Wrong: uses the menus in the order they are printed. Row i is then not sorted
// (b is not), so the "next item of the row" is not the next cheapest one.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<long long> a(n), b(m);
    for (auto& x : a) cin >> x;
    for (auto& x : b) cin >> x;
    typedef tuple<long long, int, int> Item;
    priority_queue<Item, vector<Item>, greater<Item>> heap;
    for (int i = 0; i < n && i < k; i++) heap.push({a[i] + b[0], i, 0});
    long long ans = -1;
    for (long long taken = 1; taken <= k; taken++) {
        auto [price, i, j] = heap.top();
        heap.pop();
        ans = price;
        if (j + 1 < m) heap.push({a[i] + b[j + 1], i, j + 1});
    }
    cout << ans << '\n';
    return 0;
}
