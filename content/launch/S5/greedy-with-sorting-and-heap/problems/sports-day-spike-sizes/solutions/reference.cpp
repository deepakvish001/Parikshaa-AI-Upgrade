#include <bits/stdc++.h>
using namespace std;

// Go through the pairs from the smallest size up. A runner "opens" once the size reaches lo,
// and stays useful until the size passes hi. Among the open runners, give the pair to the one
// whose range ends first: a min-heap of hi.
int mostRunners(const vector<long long>& lo, const vector<long long>& hi, vector<long long> sizes) {
    int n = lo.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return lo[x] < lo[y]; });
    sort(sizes.begin(), sizes.end());
    priority_queue<long long, vector<long long>, greater<long long>> openEnds;
    int p = 0, matched = 0;
    for (long long s : sizes) {
        while (p < n && lo[order[p]] <= s) {
            long long r = hi[order[p]];
            openEnds.push(r);  // viz: open
            p++;
        }
        while (!openEnds.empty() && openEnds.top() < s) openEnds.pop();
        if (!openEnds.empty()) {
            openEnds.pop();
            matched++;  // viz: match
        }
    }
    return matched;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, m;
        cin >> n >> m;
        vector<long long> lo(n), hi(n), sizes(m);
        for (int i = 0; i < n; i++) cin >> lo[i] >> hi[i];
        for (auto& x : sizes) cin >> x;
        cout << mostRunners(lo, hi, sizes) << '\n';
    }
    return 0;
}
