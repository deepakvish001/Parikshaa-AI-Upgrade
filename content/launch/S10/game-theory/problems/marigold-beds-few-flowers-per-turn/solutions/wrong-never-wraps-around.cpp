#include <bits/stdc++.h>
using namespace std;

// a[i] is the number of flowers in bed i. Return {count, smallest}.
pair<int, int> winningPlucks(int k, const vector<int>& a) {
    long long m = k + 1LL, total = 0;
    for (int x : a) total ^= x % m;
    int cnt = 0;
    long long least = 0;
    for (int x : a) {
        long long g = x % m, t = g ^ total;
        if (total == 0 || t > k) continue;  // viz: bed
        if (t > g) continue;
        long long r = g - t;
        if (r > x) continue;
        cnt++;
        if (least == 0 || r < least) least = r;
    }
    return {cnt, (int)least};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [cnt, least] = winningPlucks(k, a);
    cout << cnt << ' ' << least << '\n';
    return 0;
}
