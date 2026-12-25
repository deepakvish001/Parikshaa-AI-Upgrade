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
    while (i <= j) {
        if ((long long)speed[i] + speed[j] <= limit) {  // viz: pair
            total = (total + power[j - i]) % MOD;
            i++;
        } else {
            j--;
        }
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
