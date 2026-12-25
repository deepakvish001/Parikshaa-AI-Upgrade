#include <bits/stdc++.h>
#pragma GCC optimize("O3,unroll-loops")
#pragma GCC target("avx2,popcnt")
using namespace std;

long long countPairs(int n, int d, const vector<int>& x, const vector<int>& r) {
    long long total = 0;
    for (int j = 1; j < n; j++) {
        int here = x[j], reach = r[j], found = 0;
        for (int i = 0; i < j; i++) {
            int gap = abs(x[i] - here);
            found += (gap <= r[i]) & (gap <= reach) & (gap >= d);
        }
        total += found;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> x(n), r(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> r[i];
    cout << countPairs(n, d, x, r) << '\n';
    return 0;
}
