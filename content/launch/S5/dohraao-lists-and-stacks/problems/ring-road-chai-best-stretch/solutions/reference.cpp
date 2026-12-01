#include <bits/stdc++.h>
using namespace std;

long long bestStretch(const vector<int>& a, int k) {
    int n = a.size();
    // Walk the ring twice: index i of the long line is stop i % n. Ends up to n + k - 1 are enough.
    int m = n + k - 1;
    vector<long long> pre(m + 1, 0);  // sums reach about 2 * 10^10: 64 bits
    for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + a[i % n];
    // window holds start indices; their prefix sums grow from front to back.
    deque<int> window;
    long long best = LLONG_MIN;
    for (int j = 1; j <= m; j++) {
        while (!window.empty() && pre[window.back()] >= pre[j - 1]) window.pop_back();
        window.push_back(j - 1);
        // A start older than j - k would make the stretch longer than k stops.
        while (window.front() < j - k) window.pop_front();
        long long gain = pre[j] - pre[window.front()];  // viz: try
        if (gain > best) {
            best = gain;  // viz: better
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << bestStretch(a, k) << '\n';
    return 0;
}
