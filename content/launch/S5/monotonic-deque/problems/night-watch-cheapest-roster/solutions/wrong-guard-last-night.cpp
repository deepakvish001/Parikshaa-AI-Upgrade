#include <bits/stdc++.h>
using namespace std;

long long cheapestRoster(const vector<long long>& c, int k) {
    int n = c.size();
    vector<long long> cost(n + 1, 0), best(n + 1, 0);
    for (int i = 1; i <= n; i++) cost[i] = c[i - 1];
    deque<int> dq;
    dq.push_back(0);
    for (int i = 1; i <= n; i++) {
        if (dq.front() < i - k) dq.pop_front();
        best[i] = cost[i] + best[dq.front()];
        while (!dq.empty() && best[dq.back()] >= best[i]) dq.pop_back();
        dq.push_back(i);
    }
    return best[n];  // bug: forces a guard on the last night; any of the last k nights would do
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
