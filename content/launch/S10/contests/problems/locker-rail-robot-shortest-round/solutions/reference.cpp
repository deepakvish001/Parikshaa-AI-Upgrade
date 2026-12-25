#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;

long long expectedWalk(int n, long long s, const vector<long long>& x, const vector<int>& p) {
    long long inv = 1, base = 100, e = M - 2;
    while (e) {
        if (e & 1) inv = inv * base % M;
        base = base * base % M;
        e >>= 1;
    }
    vector<array<long long, 3>> far(n);
    for (int i = 0; i < n; i++) far[i] = {llabs(x[i] - s), x[i] > s ? 1 : 0, p[i]};
    sort(far.rbegin(), far.rend());
    long long none[2] = {1, 1}, total = 0;
    for (int i = 0; i < n; i++) {
        long long side = far[i][1];
        none[side] = none[side] * (100 - far[i][2]) % M * inv % M;
        long long below = i + 1 < n ? far[i + 1][0] : 0;
        long long left = (1 - none[0] + M) % M;
        long long right = (1 - none[1] + M) % M;
        long long sum = (left + right + left * right) % M;
        total = (total + (far[i][0] - below) % M * sum) % M;  // viz: piece
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long s;
    cin >> n >> s;
    vector<long long> x(n);
    vector<int> p(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> p[i];
    cout << expectedWalk(n, s, x, p) << '\n';
    return 0;
}
