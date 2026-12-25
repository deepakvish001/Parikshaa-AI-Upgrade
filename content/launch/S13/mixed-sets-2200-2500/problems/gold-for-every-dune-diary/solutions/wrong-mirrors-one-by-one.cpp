#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// gold[k] is paid for exactly k different dunes, k = 1..n+1 (gold[0] is not used).
long long diaryGold(int n, int d, const vector<long long>& gold) {
    d = abs(d);
    if (d > n || (n - d) % 2 == 1) return 0;
    vector<long long> inverse(n + 2, 1), row(n + 1, 1), pre(n + 2, 0), inside(n + 3, 0);
    for (int i = 2; i <= n; i++) inverse[i] = (MOD - MOD / i) * inverse[MOD % i] % MOD;
    for (int i = 0; i < n; i++) row[i + 1] = row[i] * (n - i) % MOD * inverse[i + 1] % MOD;
    for (int i = 0; i <= n; i++) pre[i + 1] = pre[i] + row[i];
    int middle = (n + d) / 2;
    long long total = 0;
    for (int k = d + 1; k <= n + 1; k++) {
        int period = k + 1, starts = k - d;
        long long direct = 0, mirrored = 0;
        for (int i = middle % period - period; i <= n; i += period) {
            if (i >= 0) direct += row[i];
            int lo = max(i + 1, 0), hi = min(i + starts, n);
            for (int j = lo; j <= hi; j++) mirrored = (mirrored + row[j]) % MOD;
        }
        inside[k + 1] = ((direct % MOD * starts - mirrored) % MOD + MOD) % MOD;  // viz: width
        long long exact = inside[k + 1] - 2 * inside[k] + inside[k - 1];
        total = (total + exact * gold[k]) % MOD;
    }
    return (total + MOD) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<long long> gold(n + 2, 0);
    for (int k = 1; k <= n + 1; k++) cin >> gold[k];
    cout << diaryGold(n, d, gold) << '\n';
    return 0;
}
