#include <bits/stdc++.h>
using namespace std;

long long safeScore(int m, int k, const vector<int>& bold, const vector<int>& sure) {
    int n = bold.size();
    vector<int> up = bold, low = sure;
    sort(up.begin(), up.end());
    sort(low.begin(), low.end());
    vector<long long> pre(n + 1), top(n + 1);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + up[i], top[i + 1] = top[i] + low[n - 1 - i];
    long long best = 0;
    for (int j = -1; j < n; j++) {
        long long t = j < 0 ? 0 : up[j];
        int i = upper_bound(up.begin(), up.end(), t) - up.begin();
        int c = min<int>(m, low.end() - upper_bound(low.begin(), low.end(), t));
        long long value = pre[i] + t * (n - i) - k * t + top[c] - c * t;  // viz: level
        best = max(best, value);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> bold(n), sure(n);
    for (int i = 0; i < n; i++) cin >> bold[i] >> sure[i];
    cout << safeScore(m, k, bold, sure) << '\n';
    return 0;
}
