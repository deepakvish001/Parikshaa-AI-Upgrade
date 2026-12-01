#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: merges the sorted lines of the short side with a min-heap and pops k
// times. That is O(k log r), and k can be about 10^14.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n, m, k;
    cin >> n >> m >> k;
    long long r = min(n, m), c = max(n, m);
    // heap of (value, line i, column j): the next cell of line i is i * j
    priority_queue<tuple<long long, long long, long long>, vector<tuple<long long, long long, long long>>, greater<>> pq;
    for (long long i = 1; i <= r; i++) pq.emplace(i, i, 1);
    long long val = 0;
    for (long long t = 0; t < k; t++) {
        auto [v, i, j] = pq.top();
        pq.pop();
        val = v;
        if (j < c) pq.emplace(i * (j + 1), i, j + 1);
    }
    cout << val << '\n';
    return 0;
}
