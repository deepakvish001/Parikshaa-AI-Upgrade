#include <bits/stdc++.h>
using namespace std;

// WRONG: keeps the runs in a max-heap (C++'s default priority_queue), so when the squad is too big
// it throws out the BEST batter instead of the weakest one.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<pair<long long, long long>> ps(n);
        for (auto& p : ps) cin >> p.second >> p.first;
        sort(ps.rbegin(), ps.rend());
        priority_queue<long long> heap;
        long long total = 0, best = 0;
        for (auto& p : ps) {
            heap.push(p.second);
            total += p.second;
            if ((int)heap.size() > k) {
                total -= heap.top();
                heap.pop();
            }
            best = max(best, total * p.first);
        }
        cout << best << '\n';
    }
    return 0;
}
