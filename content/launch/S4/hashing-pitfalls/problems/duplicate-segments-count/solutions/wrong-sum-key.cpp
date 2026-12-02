#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    const long long OFF = 1000000000LL, W = 2000000001LL;
    map<long long, long long> cnt;
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        long long x1, y1, x2, y2;
        cin >> x1 >> y1 >> x2 >> y2;
        long long p = (x1 + OFF) * W + (y1 + OFF);
        long long q = (x2 + OFF) * W + (y2 + OFF);
        // BUG: p + q does not care about the order of the endpoints, so reversed segments match,
        // but different segments with the same endpoint sums match too: (0, 0)-(2, 2) and (0, 2)-(2, 0).
        long long key = p + q;
        pairs += cnt[key];
        cnt[key]++;
    }
    cout << pairs << "\n";
    return 0;
}
