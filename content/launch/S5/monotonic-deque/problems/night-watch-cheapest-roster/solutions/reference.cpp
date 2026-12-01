#include <bits/stdc++.h>
using namespace std;

// Nights are 1..n. Night 0 and night n + 1 are pretend guards that cost nothing.
// best[i] = the cheapest roster for nights 1..i that has a guard on night i and no k nights in a row
// without a guard: best[i] = cost[i] + min(best[i - k .. i - 1]).
// dq keeps nights whose best rises from front to back, so the front is the cheapest previous guard.
long long cheapestRoster(const vector<long long>& c, int k) {
    int n = c.size();
    vector<long long> cost(n + 2, 0), best(n + 2, 0);
    for (int i = 1; i <= n; i++) cost[i] = c[i - 1];
    deque<int> dq;
    dq.push_back(0);
    for (int i = 1; i <= n + 1; i++) {
        if (dq.front() < i - k) {
            dq.pop_front();  // viz: drop
        }
        best[i] = cost[i] + best[dq.front()];  // viz: pick
        while (!dq.empty() && best[dq.back()] >= best[i]) dq.pop_back();
        dq.push_back(i);
    }
    return best[n + 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> c(n);
    for (auto& x : c) cin >> x;
    cout << cheapestRoster(c, k) << '\n';
    return 0;
}
