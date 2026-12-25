#include <bits/stdc++.h>
using namespace std;

static int fullTrucks(const vector<pair<int, int>>& order, int x) {
    priority_queue<long long> heap;
    long long clock = 0;
    for (auto [leaves, sacks] : order) {
        long long trips = (sacks - 1) / x + 1;
        clock += trips;
        heap.push(trips);
        if (clock > leaves) {  // viz: truck
            clock -= trips;
            priority_queue<long long> rest;
            bool gone = false;
            while (!heap.empty()) {
                if (!gone && heap.top() == trips) gone = true;
                else rest.push(heap.top());
                heap.pop();
                if (gone) break;
            }
            while (!rest.empty()) {
                heap.push(rest.top());
                rest.pop();
            }
        }
    }
    return heap.size();
}
// w[i] sacks for truck i, which leaves at minute d[i]. Return the size or -1.
int smallestBasket(int n, int k, const vector<int>& w, const vector<int>& d) {
    vector<pair<int, int>> order(n);
    for (int i = 0; i < n; i++) order[i] = {d[i], w[i]};
    sort(order.begin(), order.end());
    int lo = 1, hi = *max_element(w.begin(), w.end());
    if (fullTrucks(order, hi) < k) return -1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (fullTrucks(order, mid) >= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> w(n), d(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> d[i];
    cout << smallestBasket(n, k, w, d) << '\n';
    return 0;
}
