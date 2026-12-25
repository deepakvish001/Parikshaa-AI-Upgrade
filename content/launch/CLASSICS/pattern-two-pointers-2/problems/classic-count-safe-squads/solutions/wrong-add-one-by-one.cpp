#include <bits/stdc++.h>
using namespace std;

// Return the number of safe squads modulo 998244353.
int countSquads(vector<int> speed, long long limit) {
    const long long MOD = 998244353;
    sort(speed.begin(), speed.end());
    int n = speed.size();
    vector<long long> power(n, 1);
    for (int k = 1; k < n; k++) power[k] = power[k - 1] * 2 % MOD;
    int i = 0, j = n - 1;
    long long total = 0;
    for (i = 0; i < n; i++) {
        if ((long long)speed[i] * 2 > limit) break;
        total = (total + 1) % MOD;
        for (j = i + 1; j < n && (long long)speed[i] + speed[j] <= limit; j++) total = (total + power[j - i - 1]) % MOD;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long limit;
    cin >> n >> limit;
    vector<int> speed(n);
    for (int& x : speed) cin >> x;
    cout << countSquads(speed, limit) << '\n';
    return 0;
}
