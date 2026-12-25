#include <bits/stdc++.h>
using namespace std;

// Return the number of pairs that can share a bill.
long long countPairs(const vector<int>& t, const vector<int>& f, int m, int w) {
    int n = t.size();
    vector<pair<int, int>> rides(n);
    for (int i = 0; i < n; i++) rides[i] = {t[i], f[i]};
    sort(rides.begin(), rides.end());
    vector<int> rem(n);
    for (int i = 0; i < n; i++) rem[i] = rides[i].second % m;
    long long total = 0;
    int left = 0;
    for (int i = 0; i < n; i++) {
        while (rides[left].first < rides[i].first - w) left++;
        int need = (m - rem[i]) % m;
        for (int j = left; j < i; j++) total += rem[j] == need;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, w;
    cin >> n >> m >> w;
    vector<int> t(n), f(n);
    for (int& x : t) cin >> x;
    for (int& x : f) cin >> x;
    cout << countPairs(t, f, m, w) << '\n';
    return 0;
}
