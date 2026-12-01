#include <bits/stdc++.h>
using namespace std;

// Wrong: pays top - x when the new slab is lower, and removes the top, but forgets to
// push x back in its place. The pair that met at x then has only one level left in the
// heap, so a later lower slab moves just one of them and the cost comes out too small.
long long cheapestCost(const vector<long long>& a) {
    priority_queue<long long> heap;  // max-heap
    long long cost = 0;
    for (long long x : a) {
        heap.push(x);
        long long top = heap.top();
        if (top > x) {
            cost += top - x;
            heap.pop();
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
