#include <bits/stdc++.h>
using namespace std;

static long long arrived(long long t, long long a, long long s, long long r) {
    long long cycle = s * a + r;
    return t / cycle * s + min(s, t % cycle / a);
}
// a, s, r hold n numbers. Return {minute, porter}, porters counted from 1.
pair<long long, int> kthSack(int n, long long k, const vector<int>& a, const vector<int>& s, const vector<int>& r) {
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> q;
    vector<int> run(n, 0);
    for (int i = 0; i < n; i++) q.push({a[i], i});
    for (long long left = k; ; left--) {
        auto [t, i] = q.top();
        q.pop();
        if (left == 1) return {t, i + 1};
        run[i]++;
        long long next_time = t + a[i];
        if (run[i] == s[i]) {
            next_time += r[i];
            run[i] = 0;
        }
        q.push({next_time, i});
    }
    long long lo = 1, hi = LLONG_MAX;
    for (int i = 0; i < n; i++) hi = min(hi, k * a[i] + (k - 1) / s[i] * r[i]);
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        long long total = 0;
        for (int i = 0; i < n && total < k; i++) total += arrived(mid, a[i], s[i], r[i]);
        if (total >= k) hi = mid;  // viz: test
        else lo = mid + 1;
    }
    long long need = k;
    for (int i = 0; i < n; i++) need -= arrived(lo - 1, a[i], s[i], r[i]);
    for (int i = 0; i < n; i++) {
        if (arrived(lo, a[i], s[i], r[i]) > arrived(lo - 1, a[i], s[i], r[i])) {
            need--;
            if (need == 0) return {lo, i + 1};
        }
    }
    return {lo, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> a(n), s(n), r(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> s[i] >> r[i];
    auto [minute, porter] = kthSack(n, k, a, s, r);
    cout << minute << ' ' << porter << '\n';
    return 0;
}
