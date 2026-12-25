#include <bits/stdc++.h>
using namespace std;

// Return {p, q}: the best total a / total b in lowest terms.
pair<long long, long long> bestRate(int k, int c, const vector<int>& s, const vector<int>& a, const vector<int>& b) {
    int n = s.size();
    long long p = 0, q = 1;
    vector<pair<long long, int>> order(n);
    vector<int> used(n + 1);
    for (int round = 0;; round++) {
        if (round == 2) return {p, q};
        for (int i = 0; i < n; i++) order[i] = {a[i] * q - b[i] * p, i};
        sort(order.rbegin(), order.rend());
        fill(used.begin(), used.end(), 0);
        long long cases = 0, hours = 0;
        int left = k;
        for (auto& item : order) {
            int i = item.second;
            if (used[s[i]] < c) {
                used[s[i]]++;
                cases += a[i];
                hours += b[i];
                if (--left == 0) break;
            }
        }
        long long better = cases * q - hours * p;  // viz: round
        if (better <= 0) return {p, q};
        long long g = __gcd(cases, hours);
        p = cases / g;
        q = hours / g;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, c;
    cin >> n >> k >> c;
    vector<int> s(n), a(n), b(n);
    for (int i = 0; i < n; i++) cin >> s[i] >> a[i] >> b[i];
    auto [p, q] = bestRate(k, c, s, a, b);
    cout << p << ' ' << q << '\n';
    return 0;
}
