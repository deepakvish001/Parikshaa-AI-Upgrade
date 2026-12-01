#include <bits/stdc++.h>
using namespace std;

// WRONG: treats finishing ON the deadline day as late (total >= e), so a course that ends exactly
// on its last day is dropped.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<pair<long long, long long>> cs(n);
        for (auto& c : cs) cin >> c.second >> c.first;
        sort(cs.begin(), cs.end());
        priority_queue<long long> heap;
        long long total = 0;
        for (auto& c : cs) {
            heap.push(c.second);
            total += c.second;
            if (total >= c.first) {
                total -= heap.top();
                heap.pop();
            }
        }
        cout << heap.size() << ' ' << total << '\n';
    }
    return 0;
}
