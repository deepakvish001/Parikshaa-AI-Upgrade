#include <bits/stdc++.h>
using namespace std;

// Bug (too slow): recomputes n! from 1 for every question. With 5 * 10^4 questions near
// n = 10^6 that is about 5 * 10^10 multiplications.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long MOD = 1000000007LL;
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        long long f = 1;
        for (int i = 2; i <= n; i++) f = f * i % MOD;
        out += to_string(f) + "\n";
    }
    cout << out;
    return 0;
}
