#include <bits/stdc++.h>
using namespace std;

// Slow: adds up the k days of every window again from scratch. That is (n - k + 1) * k steps;
// with 2 * 10^5 days and k = 10^5 it is about 10^10 additions.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long m, r;
    cin >> n >> k >> m >> r;
    vector<long long> p(n);
    for (auto &x : p) cin >> x;
    int count = 0;
    for (int start = 0; start + k <= n; start++) {
        long long s = 0;
        for (int j = start; j < start + k; j++) s += p[j];
        if (((s % m) + m) % m == r) count++;
    }
    cout << count << '\n';
    return 0;
}
