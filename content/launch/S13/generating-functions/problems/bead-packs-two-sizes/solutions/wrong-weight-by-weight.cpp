#include <bits/stdc++.h>
using namespace std;

const int MOD = 998244353;

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n, a, b;
        cin >> n >> a >> b;
        long long both = a / __gcd(a, b) * b;
        vector<int> ways(n + 1, 0);
        ways[0] = 1;
        for (long long w = 1; w * min(a, b) <= n; w++) {
            for (long long step : {w * a, w * b})
                for (long long i = step; i <= n; i++) {
                    ways[i] += ways[i - step];
                    if (ways[i] >= MOD) ways[i] -= MOD;
                }
            for (long long i = n; i >= w * both; i--) {
                ways[i] -= ways[i - w * both];
                if (ways[i] < 0) ways[i] += MOD;
            }
        }
        cout << ways[n] << '\n';
    }
}
