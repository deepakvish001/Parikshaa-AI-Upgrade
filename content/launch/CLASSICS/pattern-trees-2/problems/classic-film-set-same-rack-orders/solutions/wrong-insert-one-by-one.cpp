#include <bits/stdc++.h>
using namespace std;

// order lists the scene numbers as filmed. Return the count of other orders, mod 1000000007.
long long otherOrders(int n, const vector<int>& order) {
    const long long mod = 1000000007;
    vector<long long> fact(n + 1, 1), inv(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[n], result = 1;
    for (long long e = mod - 2; e > 0; e >>= 1) {
        if (e & 1) result = result * base % mod;
        base = base * base % mod;
    }
    inv[n] = result;
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
    vector<int> at(n + 2, 0), before(n + 2, 0), after(n + 2, 0), below(n + 2, 0);
    vector<long long> ways(n + 2, 1);
    for (int i = 0; i < n; i++) at[order[i]] = i + 1;
    for (int k = 1; k <= n; k++) {
        before[k] = k - 1;
        after[k] = k + 1;
    }
    vector<int> left(n + 1, 0), right(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i < n; i++) {
        int key = order[i], cur = order[0];
        while (true) {
            int& side = key < cur ? left[cur] : right[cur];
            if (side == 0) {
                side = key;
                parent[key] = cur;
                break;
            }
            cur = side;
        }
    }
    for (int i = n - 1; i > 0; i--) {
        int k = order[i];
        int p = parent[k];
        int s = below[p], t = below[k] + 1;
        ways[p] = ways[p] * ways[k] % mod * (fact[s + t] * inv[s] % mod * inv[t] % mod) % mod;  // viz: join
        below[p] = s + t;
    }
    return (ways[order[0]] - 1 + mod) % mod;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> order(n);
    for (int& x : order) cin >> x;
    cout << otherOrders(n, order) << '\n';
    return 0;
}
