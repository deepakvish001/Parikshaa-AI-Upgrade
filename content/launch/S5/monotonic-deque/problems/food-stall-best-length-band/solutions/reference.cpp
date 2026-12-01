#include <bits/stdc++.h>
using namespace std;

// pre[i] = p[0] + ... + p[i - 1]. The stretch of days j + 1 .. e (1-based) earns pre[e] - pre[j],
// and its length e - j must be between L and R, so j runs over e - R .. e - L.
// For each end e, take the smallest pre[j] in that window: dq keeps j with rising pre[j].
long long bestStretch(const vector<long long>& p, int L, int R) {
    int n = p.size();
    vector<long long> pre(n + 1, 0);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + p[i];
    deque<int> dq;
    long long best = LLONG_MIN;
    for (int e = L; e <= n; e++) {
        int j = e - L;  // the newest start allowed for this end
        while (!dq.empty() && pre[dq.back()] >= pre[j]) dq.pop_back();
        dq.push_back(j);  // viz: push
        if (dq.front() < e - R) dq.pop_front();  // that start would make the stretch longer than R days
        long long cand = pre[e] - pre[dq.front()];  // viz: take
        best = max(best, cand);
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
