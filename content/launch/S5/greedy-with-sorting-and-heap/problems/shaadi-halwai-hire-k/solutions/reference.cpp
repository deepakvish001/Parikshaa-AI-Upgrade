#include <bits/stdc++.h>
using namespace std;

// Sort the halwais by arrival day. When halwai i is the last to arrive, the best team is
// halwai i plus the cheapest of the earlier ones, so keep the k smallest fees seen so far
// in a max-heap and their sum.
long long leastCost(const vector<long long>& arrive, const vector<long long>& fee, int k, long long rent) {
    int n = arrive.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return arrive[x] < arrive[y]; });
    priority_queue<long long> heap;
    long long total = 0, best = -1;
    for (int i : order) {
        long long a = arrive[i], c = fee[i];
        heap.push(c);
        total += c;  // viz: add
        if ((int)heap.size() > k) {
            long long dearest = heap.top();
            heap.pop();
            total -= dearest;  // viz: drop
        }
        if ((int)heap.size() == k) {
            long long cost = rent * a + total;
            if (best < 0 || cost < best) {
                best = cost;  // viz: check
            }
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        long long rent;
        cin >> n >> k >> rent;
        vector<long long> arrive(n), fee(n);
        for (int i = 0; i < n; i++) cin >> arrive[i] >> fee[i];
        cout << leastCost(arrive, fee, k, rent) << '\n';
    }
    return 0;
}
