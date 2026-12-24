#include <bits/stdc++.h>
using namespace std;

long long leastUneven(const vector<int>& h, int k) {
    int n = h.size();
    const long long big = 1000000000000LL;
    long long answer = big;
    vector<int> line(n);
    vector<long long> cost(n + 1);
    for (int shift = 0; shift < min(k, n) - 1; shift++) {
        for (int i = 0; i < n; i++) line[i] = h[(i - shift + n) % n];
        cost.assign(n + 1, big);
        cost[0] = 0;
        for (int i = 2; i <= n; i++) {
            int high = line[i - 1], low = line[i - 1];
            for (int j = i - 2; j >= 0 && j >= i - k; j--) {
                high = max(high, line[j]);
                low = min(low, line[j]);
                cost[i] = min(cost[i], cost[j] + high - low);
            }
        }
        answer = min(answer, cost[n]);  // viz: start
    }
    return answer >= big ? -1 : answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    cout << leastUneven(h, k) << '\n';
    return 0;
}
