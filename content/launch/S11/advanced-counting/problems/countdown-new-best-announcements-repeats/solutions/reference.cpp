#include <bits/stdc++.h>
using namespace std;

// n ratings, exactly k shouts. Return the number of different orders modulo 1000000007.
long long countOrders(int n, int k, vector<int> rating) {
    const long long mod = 1000000007LL;
    auto power = [&](long long b, long long e) {
        long long r = 1;
        while (e > 0) {
            if (e & 1) r = r * b % mod;
            b = b * b % mod;
            e >>= 1;
        }
        return r;
    };
    vector<long long> fact(n + 1, 1), inv(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
    inv[n] = power(fact[n], mod - 2);
    for (int i = n; i >= 1; i--) inv[i - 1] = inv[i] * i % mod;
    auto choose = [&](int a, int b) { return b > a ? 0LL : fact[a] * inv[b] % mod * inv[a - b] % mod; };
    sort(rating.rbegin(), rating.rend());
    vector<long long> ways(k + 1, 0);
    ways[0] = 1;
    int placed = 0;
    for (int i = 0; i < n;) {
        int j = i;
        while (j < n && rating[j] == rating[i]) j++;
        int c = j - i;
        long long front = choose(placed + c - 1, c - 1);
        long long other = choose(placed + c - 1, c);
        placed += c;
        int top = k < placed ? k : placed;
        for (int s = top; s >= 1; s--) ways[s] = (ways[s] * other + ways[s - 1] * front) % mod;  // viz: group
        ways[0] = 0;
        i = j;
    }
    return ways[k];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> rating(n);
    for (int& x : rating) cin >> x;
    cout << countOrders(n, k, rating) << '\n';
    return 0;
}
