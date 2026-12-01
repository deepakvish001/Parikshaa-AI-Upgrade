#include <bits/stdc++.h>
using namespace std;

// Merges the n sorted rows with a min-heap and pops k times: O(k log n), and k can be n * n = 9 * 10^8.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> s(n), d(n);
    for (int i = 0; i < n; i++) cin >> s[i] >> d[i];
    // heap entry: (price, row, column)
    priority_queue<tuple<long long, int, int>, vector<tuple<long long, int, int>>, greater<>> pq;
    for (int i = 0; i < n; i++) pq.emplace(s[i], i, 0);
    long long ans = 0;
    for (long long t = 0; t < k; t++) {
        auto [price, i, j] = pq.top();
        pq.pop();
        ans = price;
        if (j + 1 < n) pq.emplace(s[i] + (long long)(j + 1) * d[i], i, j + 1);
    }
    cout << ans << '\n';
    return 0;
}
