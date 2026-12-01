#include <bits/stdc++.h>
using namespace std;

// Mistake: forgets that the road is a ring. Only stretches inside stops 1..n are tried, so a
// stretch that runs past stop n into stop 1 is never seen.
long long bestStretch(const vector<int>& a, int k) {
    int n = a.size();
    vector<long long> pre(n + 1, 0);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
    deque<int> window;
    long long best = LLONG_MIN;
    for (int j = 1; j <= n; j++) {
        while (!window.empty() && pre[window.back()] >= pre[j - 1]) window.pop_back();
        window.push_back(j - 1);
        while (window.front() < j - k) window.pop_front();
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
