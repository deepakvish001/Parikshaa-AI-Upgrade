#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 16];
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
    vector<long long> a(n);   // values up to 2 * 10^9: a sum of 2 needs 64 bits
    for (int i = 0; i < n; i++) a[i] = nextLong();
    unordered_map<long long, int> first;   // pair sum -> the first pair with it, packed as k * n + l
    first.reserve((size_t)n * (n - 1) / 2 + 1);
    for (int j = 0; j < n; j++) {
        for (int i = 0; i < j; i++) {
            long long s = a[i] + a[j];
            auto it = first.find(s);
            if (it == first.end()) {
                first.emplace(s, i * n + j);   // viz: store
                continue;
            }
            int k = it->second / n, l = it->second % n;   // viz: clash
            if (k != i && k != j && l != i && l != j) {
                printf("YES\n%d %d %d %d\n", k + 1, l + 1, i + 1, j + 1);   // viz: found
                return 0;
            }
        }
    }
    printf("NO\n");   // viz: none
    return 0;
}
