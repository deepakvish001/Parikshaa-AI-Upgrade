#include <bits/stdc++.h>
using namespace std;

// Return {p, q} in lowest terms, or {-1, 0} if no pair has total at least T.
pair<long long, long long> aheadChance(int T, const vector<int>& a, vector<int> b) {
    sort(b.begin(), b.end());
    long long seen = 0, ahead = 0;
    for (int x : a) {
        long long low = lower_bound(b.begin(), b.end(), T - x) - b.begin();
        long long high = lower_bound(b.begin(), b.end(), x) - b.begin();
        seen += (long long)b.size() - low;
        ahead += std::max(0LL, high - low);  // viz: one
    }
    if (seen == 0) return {-1, 0};
    long long g = __gcd(ahead, seen);
    return {ahead / g, seen / g};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, T;
    cin >> n >> m >> T;
    vector<int> a(n), b(m);
    for (int& x : a) cin >> x;
    for (int& y : b) cin >> y;
    auto [p, q] = aheadChance(T, a, b);
    if (p < 0) cout << -1 << '\n';
    else cout << p << ' ' << q << '\n';
    return 0;
}
