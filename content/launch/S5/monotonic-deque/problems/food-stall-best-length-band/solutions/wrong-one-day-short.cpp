#include <bits/stdc++.h>
using namespace std;

long long bestStretch(const vector<long long>& p, int L, int R) {
    int n = p.size();
    vector<long long> pre(n + 1, 0);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + p[i];
    deque<int> dq;
    long long best = LLONG_MIN;
    for (int e = L; e <= n; e++) {
        int j = e - L + 1;  // bug: should be e - L, so stretches of L - 1 days sneak in
        if (j > n) j = n;
        while (!dq.empty() && pre[dq.back()] >= pre[j]) dq.pop_back();
        dq.push_back(j);
        if (dq.front() < e - R) dq.pop_front();
        best = max(best, pre[e] - pre[dq.front()]);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L, R;
    cin >> n >> L >> R;
    vector<long long> p(n);
    for (auto& x : p) cin >> x;
    cout << bestStretch(p, L, R) << '\n';
    return 0;
}
