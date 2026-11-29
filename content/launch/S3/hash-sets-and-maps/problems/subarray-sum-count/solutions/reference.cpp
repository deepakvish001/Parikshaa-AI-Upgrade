#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 22];
static size_t len, pos;

long long nextLong() {
    while (pos < len && buf[pos] != '-' && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    bool neg = false;
    if (pos < len && buf[pos] == '-') neg = true, pos++;
    long long value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return neg ? -value : value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = (int)nextLong();
    long long k = nextLong();
    // Prefix sums reach n * 10^9 = 10^14 and the answer up to n * (n + 1) / 2, about 5 * 10^9:
    // both need 64 bits.
    unordered_map<long long, long long> seen;
    seen.reserve(2 * n + 2);
    seen[0] = 1;   // viz: start
    long long pre = 0, ans = 0;
    for (int r = 0; r < n; r++) {
        long long x = nextLong();
        pre += x;
        auto it = seen.find(pre - k);   // find, not seen[pre - k]: that would insert a 0
        if (it != seen.end()) ans += it->second;   // viz: look
        seen[pre]++;   // viz: add
    }
    printf("%lld\n", ans);
    return 0;
}
