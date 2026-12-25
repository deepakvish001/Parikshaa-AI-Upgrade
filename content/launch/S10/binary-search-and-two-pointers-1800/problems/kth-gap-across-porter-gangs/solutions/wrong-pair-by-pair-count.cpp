#include <bits/stdc++.h>
using namespace std;

static long long closePairs(const vector<int>& v, int x) {
    long long total = 0;
    size_t j = 0;
    for (size_t i = 0; i < v.size(); i++) {
        while (v[i] - v[j] > x) j++;
        total += i - j;
    }
    return total;
}
// a[i] is the strength and g[i] the gang of porter i. Return the k-th gap or -1.
int kthGap(int n, long long k, const vector<int>& a, const vector<int>& g) {
    vector<pair<int, int>> order(n);
    for (int i = 0; i < n; i++) order[i] = {a[i], g[i]};
    sort(order.begin(), order.end());
    vector<int> everyone(n);
    vector<vector<int>> gangs(n + 1);
    for (int i = 0; i < n; i++) {
        everyone[i] = order[i].first;
        gangs[order[i].second].push_back(order[i].first);
    }
    long long allowed = (long long)n * (n - 1) / 2;
    for (auto& v : gangs) allowed -= (long long)v.size() * ((long long)v.size() - 1) / 2;
    if (k > allowed) return -1;
    int lo = 0, hi = everyone[n - 1] - everyone[0];
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        long long pairs = 0;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < i; j++) pairs += (abs(a[i] - a[j]) <= mid) & (g[i] != g[j]);
        if (pairs >= k) hi = mid;  // viz: test
        else lo = mid + 1;
    }
    return lo;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> a(n), g(n);
    for (int& x : a) cin >> x;
    for (int& x : g) cin >> x;
    cout << kthGap(n, k, a, g) << '\n';
    return 0;
}
