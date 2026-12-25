#include <bits/stdc++.h>
using namespace std;

// Return the m-th smallest key with at most k falls, or -1.
int mthKey(const vector<int>& a, int k, int m) {
    int n = a.size();
    int cost[30][2] = {{0}};
    for (int i = 0; i + 1 < n; i++) {
        if (a[i] == a[i + 1]) {
            cost[0][0]++;
            continue;
        }
        int h = 31 - __builtin_clz(a[i] ^ a[i + 1]);
        cost[h][a[i] > a[i + 1] ? 0 : 1]++;  // viz: pair
    }
    k = std::min(k, n - 1);
    vector<vector<long long>> ways(31, vector<long long>(k + 1, 0));
    ways[0].assign(k + 1, 1);
    for (int h = 0; h < 30; h++)
        for (int s = 0; s <= k; s++) {
            long long value = 0;
            if (s >= cost[h][0]) value += ways[h][s - cost[h][0]];
            if (s >= cost[h][1]) value += ways[h][s - cost[h][1]];
            ways[h + 1][s] = value;
        }
    if (ways[30][k] < m) return -1;
    long long left = m;
    int x = 0;
    for (int h = 29; h >= 0; h--) {
        long long zero = k >= cost[h][0] ? ways[h][k - cost[h][0]] : 0;
        if (left > zero) {
            left -= zero;
            k -= cost[h][1];
            x |= 1 << h;  // viz: one
        } else {
            k -= cost[h][0];
        }
    }
    return x;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, m;
    cin >> n >> k >> m;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << mthKey(a, k, m) << '\n';
    return 0;
}
