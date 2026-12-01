#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: puts the bags on one at a time, always on the lowest section, with a
// min-heap. That is O(B log n), and B can be 10^18.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long B;
    cin >> n >> B;
    priority_queue<long long, vector<long long>, greater<long long>> pq;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        pq.push(x);
    }
    for (long long b = 0; b < B; b++) {
        long long v = pq.top();
        pq.pop();
        pq.push(v + 1);
    }
    cout << pq.top() << '\n';
    return 0;
}
