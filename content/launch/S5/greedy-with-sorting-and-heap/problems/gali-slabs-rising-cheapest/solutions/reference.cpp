#include <bits/stdc++.h>
using namespace std;

// Make the heights non-decreasing; changing a height by 1 cm costs 1.
// Keep a max-heap of "levels". The top is the lowest height the slabs so far can end at
// without paying more. When a new slab x is lower than the top, the two must meet
// somewhere between x and top: that costs top - x wherever they meet. Then the old top
// is replaced by x, so a later, even lower slab can still move that pair down.
long long cheapestCost(const vector<long long>& a) {
    priority_queue<long long> heap;  // max-heap
    long long cost = 0;
    for (long long x : a) {
        heap.push(x);  // viz: push
        long long top = heap.top();
        if (top > x) {
            cost += top - x;  // viz: fix
            heap.pop();
            heap.push(x);
        }
    }
    return cost;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> a(n);
        for (auto& x : a) cin >> x;
        out += to_string(cheapestCost(a));
        out += '\n';
    }
    cout << out;
    return 0;
}
