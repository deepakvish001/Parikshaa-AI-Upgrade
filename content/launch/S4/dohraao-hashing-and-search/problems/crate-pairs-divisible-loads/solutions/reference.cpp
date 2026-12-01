#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    // cnt[r] = how many crates leave remainder r when the load is divided by k
    map<long long, long long> cnt;
    for (long long x : w) {
        long long r = x % k;
        cnt[r]++;   // viz: count
    }
    long long pairs = 0;
    for (auto& [r, c] : cnt) {
        long long s = (k - r) % k;   // the remainder a partner must leave
        if (r == s) {
            pairs += c / 2;   // viz: self
        } else if (r < s) {
            auto it = cnt.find(s);
            long long other = (it == cnt.end()) ? 0 : it->second;
            pairs += min(c, other);   // viz: match
        }
    }
    cout << pairs << "\n";
    return 0;
}
