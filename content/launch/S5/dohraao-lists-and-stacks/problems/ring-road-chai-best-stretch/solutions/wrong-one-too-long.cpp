#include <bits/stdc++.h>
using namespace std;

// Mistake: drops a start only when it is older than j - k - 1, so stretches of k + 1 stops are
// allowed too.
long long bestStretch(const vector<int>& a, int k) {
    int n = a.size();
    int m = n + k;
    vector<long long> pre(m + 1, 0);
    for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + a[i % n];
    deque<int> window;
    long long best = LLONG_MIN;
    for (int j = 1; j <= m; j++) {
        while (!window.empty() && pre[window.back()] >= pre[j - 1]) window.pop_back();
        window.push_back(j - 1);
        while (window.front() < j - k - 1) window.pop_front();
        best = max(best, pre[j] - pre[window.front()]);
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
