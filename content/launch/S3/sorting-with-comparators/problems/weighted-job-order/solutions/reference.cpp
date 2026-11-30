#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

long long nextLong() {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    long long value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

int main() {
    const long long MOD = 1000000007LL;
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = (int)nextLong();
    vector<pair<long long, long long>> jobs;   // (t, w)
    jobs.reserve(n);
    for (int i = 0; i < n; i++) {
        long long t = nextLong();
        long long w = nextLong();
        jobs.emplace_back(t, w);   // viz: read
    }
    // a before b when t_a / w_a < t_b / w_b. Cross-multiplied: t_a * w_b < t_b * w_a. Both sides
    // are at most 10^18, which fits in long long (up to about 9.2 * 10^18). No division, no doubles.
    sort(jobs.begin(), jobs.end(), [](const pair<long long, long long>& a, const pair<long long, long long>& b) {
        return a.first * b.second < b.first * a.second;
    });   // viz: sort
    long long clock = 0, total = 0;   // clock is the real finish time (at most 4 * 10^13)
    for (const auto& [t, w] : jobs) {
        clock += t;
        total = (total + w % MOD * (clock % MOD)) % MOD;   // viz: run
    }
    printf("%lld\n", total);
    return 0;
}
