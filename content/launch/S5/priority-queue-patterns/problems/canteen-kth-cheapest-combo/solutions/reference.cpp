#include <bits/stdc++.h>
using namespace std;

// Row i is the sorted list a[i] + b[0], a[i] + b[1], ... The heap holds one entry per row:
// (price, i, j). Only the first min(n, k) rows can matter.
long long kthCheapest(vector<long long> a, vector<long long> b, long long k) {
    sort(a.begin(), a.end());
    sort(b.begin(), b.end());
    int n = a.size(), m = b.size();
    typedef tuple<long long, int, int> Item;
    priority_queue<Item, vector<Item>, greater<Item>> heap;
    for (int i = 0; i < n && i < k; i++) heap.push({a[i] + b[0], i, 0});
    for (long long taken = 1; taken <= k; taken++) {
        auto [price, i, j] = heap.top();
        heap.pop();  // viz: pop
        if (taken == k) return price;
        if (j + 1 < m) {
            heap.push({a[i] + b[j + 1], i, j + 1});  // viz: push
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<long long> a(n), b(m);
    for (auto& x : a) cin >> x;
    for (auto& x : b) cin >> x;
    cout << kthCheapest(a, b, k) << '\n';
    return 0;
}
