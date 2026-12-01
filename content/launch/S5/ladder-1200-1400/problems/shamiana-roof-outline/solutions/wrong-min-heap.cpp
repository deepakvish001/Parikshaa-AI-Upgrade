#include <bits/stdc++.h>
using namespace std;

// Bug: the heap is ordered with greater<>, so its top is the LOWEST roof that has started, not the
// tallest. The outline follows the lowest roof wherever roofs overlap.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<long long, 3>> t(n);
    vector<long long> xs;
    for (auto& a : t) {
        cin >> a[0] >> a[1] >> a[2];
        xs.push_back(a[0]);
        xs.push_back(a[1]);
    }
    sort(xs.begin(), xs.end());
    xs.erase(unique(xs.begin(), xs.end()), xs.end());
    sort(t.begin(), t.end());
    priority_queue<pair<long long, long long>, vector<pair<long long, long long>>, greater<>> heap;
    size_t k = 0;
    vector<pair<long long, long long>> out;
    long long prev = 0;
    for (long long x : xs) {
        while (k < t.size() && t[k][0] <= x) {
            heap.push({t[k][2], t[k][1]});
            k++;
        }
        while (!heap.empty() && heap.top().second <= x) heap.pop();
        long long cur = heap.empty() ? 0 : heap.top().first;
        if (cur != prev) {
            out.push_back({x, cur});
            prev = cur;
        }
    }
    cout << out.size() << "\n";
    for (auto& p : out) cout << p.first << " " << p.second << "\n";
    return 0;
}
