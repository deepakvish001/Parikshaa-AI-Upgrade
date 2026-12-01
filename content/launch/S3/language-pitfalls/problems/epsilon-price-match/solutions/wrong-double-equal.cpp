#include <bits/stdc++.h>
using namespace std;

// Bug: the prices are read as double, and the partner price is looked up as the double T - x.
// 0.3 - 0.1 is 0.19999999999999998, not the double read from "0.2", so the lookup misses.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    double target;
    cin >> n >> target;
    unordered_map<double, long long> cnt;
    long long ans = 0;
    for (int i = 0; i < n; i++) {
        double x;
        cin >> x;
        auto f = cnt.find(target - x);
        if (f != cnt.end()) ans += f->second;
        cnt[x]++;
    }
    cout << ans << '\n';
    return 0;
}
