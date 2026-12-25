#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;
long long power(long long b, long long e) {
    long long r = 1;
    b = (b % MOD + MOD) % MOD;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// up[i], down[i] are the weights at mark i, for i = 1..n-1. Return the answers for s = d..n-1.
vector<long long> minutesUntilAlarm(int n, int d, const vector<long long>& up, const vector<long long>& down) {
    vector<long long> fair(n + 1, 0), clock(n + 1, 0);
    long long step = 1, fall = 0;
    fair[1] = 1;
    for (int i = 1; i < n; i++) {
        long long ratio = down[i] * power(up[i], MOD - 2) % MOD;
        step = step * ratio % MOD;
        fall = (ratio * (fall - 1) - 1) % MOD;
        fair[i + 1] = (fair[i] + step) % MOD;
        clock[i + 1] = (clock[i] + fall) % MOD;  // viz: mark
    }
    vector<long long> answer(n + 1, 0);
    for (int m = n - 1; m >= d; m--) {
        int low = m - d;
        long long again = 1, rate = 0;
        fair[low] = clock[low] = 0;
        fair[low + 1] = 1;
        clock[low + 1] = 0;
        for (int i = low + 1; i <= m; i++) {
            long long ratio = down[i] * power(up[i], MOD - 2) % MOD;
            again = again * ratio % MOD;
            rate = (ratio * (rate - 1) - 1) % MOD;
            fair[i + 1] = (fair[i] + again) % MOD;
            clock[i + 1] = (clock[i] + rate) % MOD;
        }
        long long top = (fair[m] - fair[low]) * power(fair[m + 1] - fair[low], MOD - 2) % MOD;
        long long time = (clock[m] - top * clock[m + 1] % MOD - (1 - top) * clock[low] % MOD) % MOD;
        answer[m] = ((time + top * answer[m + 1]) % MOD + MOD) % MOD;  // viz: high
    }
    return vector<long long>(answer.begin() + d, answer.begin() + n);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<long long> up(n, 0), down(n, 0);
    for (int i = 1; i < n; i++) cin >> up[i] >> down[i];
    for (long long x : minutesUntilAlarm(n, d, up, down)) cout << x << ' ';
    cout << '\n';
    return 0;
}
