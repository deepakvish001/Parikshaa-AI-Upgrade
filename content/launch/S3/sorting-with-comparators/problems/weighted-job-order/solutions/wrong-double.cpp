#include <bits/stdc++.h>
using namespace std;

// Bug: compares the ratios as doubles, t_a / w_a < t_b / w_b. A double keeps about 16 digits.
// 999999999 / 999999998 and 999999998 / 999999997 differ only in the 18th digit, so both
// become the same double, the sort sees a tie, and the jobs can stay in the wrong order.
int main() {
    const long long MOD = 1000000007LL;
    int n;
    if (scanf("%d", &n) != 1) return 0;
    vector<pair<long long, long long>> jobs(n);
    for (auto& [t, w] : jobs) if (scanf("%lld %lld", &t, &w) != 2) return 0;
    sort(jobs.begin(), jobs.end(), [](const pair<long long, long long>& a, const pair<long long, long long>& b) {
        return (double)a.first / a.second < (double)b.first / b.second;
    });
    long long clock = 0, total = 0;
    for (const auto& [t, w] : jobs) {
        clock += t;
        total = (total + w % MOD * (clock % MOD)) % MOD;
    }
    printf("%lld\n", total);
    return 0;
}
