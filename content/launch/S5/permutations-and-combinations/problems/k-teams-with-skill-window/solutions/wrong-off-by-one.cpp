#include <bits/stdc++.h>
using namespace std;

// Wrong: the loop runs while i < n - need instead of i <= n - need. With 0-based indices,
// the last player who can still start the rest of the team is at n - need, so every team
// that uses the strongest possible player at some level is never counted.
long long countTeams(const vector<long long>& a, const vector<long long>& pre, int start, int need,
                     long long total, long long low, long long high) {
    int n = a.size();
    if (need == 0) return (low <= total && total <= high) ? 1 : 0;
    if (n - start < need) return 0;
    if (total + pre[n] - pre[n - need] < low) return 0;
    long long count = 0;
    for (int i = start; i < n - need; i++) {
        if (total + pre[i + need] - pre[i] > high) break;
        count += countTeams(a, pre, i + 1, need - 1, total + a[i], low, high);
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long low, high;
    cin >> n >> k >> low >> high;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    sort(a.begin(), a.end());
    vector<long long> pre(n + 1, 0);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
    cout << countTeams(a, pre, 0, k, 0, low, high) << '\n';
    return 0;
}
