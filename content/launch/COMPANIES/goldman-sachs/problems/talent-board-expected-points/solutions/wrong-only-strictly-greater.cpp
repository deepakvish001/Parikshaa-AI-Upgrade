#include <bits/stdc++.h>
using namespace std;

// Return the expected points modulo 1000000007.
long long expectedBoard(int k, const vector<long long>& score) {
    const long long mod = 1000000007LL;
    int n = score.size();
    vector<long long> inv(n + 2, 1);
    for (int i = 2; i <= n; i++) inv[i] = (mod - mod / i) * inv[mod % i] % mod;
    vector<long long> rank = score;
    sort(rank.rbegin(), rank.rend());
    long long total = 0;
    int m = n;
    for (int i = n - 1; i >= 0; i--) {
        if (i == 0) m = 1;
        int first = lower_bound(rank.begin(), rank.end(), rank[i], greater<long long>()) - rank.begin();
        m = first + 1;
        total = (total + rank[i] * min(k, m) % mod * inv[m]) % mod;  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> score(n);
    for (auto& x : score) cin >> x;
    cout << expectedBoard(k, score) << '\n';
    return 0;
}
