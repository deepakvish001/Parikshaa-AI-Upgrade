#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

long long power(long long base, long long exp) {
    long long result = 1;
    while (exp > 0) {
        if (exp & 1) result = result * base % MOD;
        base = base * base % MOD;
        exp >>= 1;
    }
    return result;
}

// Place i (2..n) is joined to parent[i] by a road of length[i]. Return the value modulo MOD.
long long eveningRide(int n, long long k, const vector<int>& parent, const vector<long long>& length) {
    vector<long long> size(n + 1, 1), depth(n + 1, 0);
    for (int i = n; i >= 2; i--) size[parent[i]] += size[i];
    long long share = power(n, MOD - 2);
    long long roads = 0;
    for (int i = 2; i <= n; i++) {
        depth[i] = (depth[parent[i]] + length[i]) % MOD;
        long long needed = (1 - power((n - size[i]) * share % MOD, k) + MOD) % MOD;
        roads = (roads + length[i] * needed) % MOD;  // viz: road
    }
    sort(depth.begin() + 1, depth.end());
    long long farthest = 0, below = 0;
    for (int count_ = 1; count_ <= n; count_++) {
        long long here = power(count_ * share % MOD, k);
        farthest = (farthest + depth[count_] % MOD * ((here - below + MOD) % MOD)) % MOD;  // viz: far
        below = here;
    }
    return (2 * roads - farthest + MOD) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> parent(n + 1, 0);
    vector<long long> length(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i] >> length[i];
    cout << eveningRide(n, k, parent, length) << '\n';
    return 0;
}
