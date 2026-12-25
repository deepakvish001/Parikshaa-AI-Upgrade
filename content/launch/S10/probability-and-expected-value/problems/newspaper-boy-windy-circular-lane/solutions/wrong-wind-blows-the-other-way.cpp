#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

long long inverse(long long x) {
    long long a = x % MOD, b = MOD, u = 1, v = 0;
    while (b) {
        long long q = a / b;
        a -= q * b;
        swap(a, b);
        u -= q * v;
        swap(u, v);
    }
    return (u % MOD + MOD) % MOD;
}

// Return the expected number of minutes modulo 998244353.
long long deliveryTime(int length, int start, int p, const vector<int>& houses) {
    p = 100 - p;
    long long ratio = (100 - p) * inverse(p) % MOD;
    long long drift = 100 * inverse(2 * p - 100 + MOD) % MOD;
    vector<long long> power(length + 1, 1);
    for (int d = 1; d <= length; d++) power[d] = power[d - 1] * ratio % MOD;
    vector<int> point(houses.begin(), houses.end());
    point.push_back(start);
    sort(point.begin(), point.end());
    point.erase(unique(point.begin(), point.end()), point.end());
    int k = point.size();
    auto apart = [&](int from, int to) { return (long long)((point[to] - point[from] + length) % length); };
    vector<long long> left(k, 0), right(k, 0), newLeft(k), newRight(k);
    for (int size = k - 1; size >= 1; size--) {
        for (int i = 0; i < k; i++) {
            int prev = (i + k - 1) % k, j = (i + size - 1) % k;
            long long span = apart(i, j), before = apart(prev, i), after = apart(j, (j + 1) % k);
            long long whole = before + span + after;
            long long inv = inverse(1 - power[whole] + MOD);
            long long goLeft = left[prev], goRight = right[i];
            long long a = before;
            long long front = (1 - power[a] + MOD) * inv % MOD;
            newLeft[i] = ((whole * front - a + MOD) % MOD * drift + goLeft + front * (goRight - goLeft + MOD)) % MOD;  // viz: arc
            a = before + span;
            front = (1 - power[a] + MOD) * inv % MOD;
            newRight[i] = ((whole * front - a + MOD) % MOD * drift + goLeft + front * (goRight - goLeft + MOD)) % MOD;
        }
        left = newLeft;
        right = newRight;
    }
    return left[lower_bound(point.begin(), point.end(), start) - point.begin()];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int length, start, p, m;
    cin >> length >> start >> p >> m;
    vector<int> houses(m);
    for (int i = 0; i < m; i++) cin >> houses[i];
    cout << deliveryTime(length, start, p, houses) << '\n';
    return 0;
}
