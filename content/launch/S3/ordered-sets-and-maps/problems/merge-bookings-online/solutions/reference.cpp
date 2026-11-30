#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 21];
static size_t len, pos;

long long nextLong() {
    while (pos < len && buf[pos] != '-' && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    bool neg = false;
    if (pos < len && buf[pos] == '-') neg = true, pos++;
    long long value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return neg ? -value : value;
}

// blocks maps the start of each busy block to its end. upper_bound(l) is the first block that
// starts after l; the block just before it is the only earlier block that can reach l. Every
// block that is swallowed is erased with it = erase(it), so each block is erased at most once.
// The total can be 4 * 10^9 + 1, more than an int holds: long long.
int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = (int)nextLong();
    map<long long, long long> blocks;
    long long total = 0;
    string out;
    out.reserve((size_t)n * 18);
    for (int t = 0; t < n; t++) {
        long long l = nextLong(), r = nextLong();
        auto it = blocks.upper_bound(l);
        if (it != blocks.begin() && prev(it)->second >= l - 1)
            --it;   // viz: back
        while (it != blocks.end() && it->first <= r + 1) {
            l = min(l, it->first);
            r = max(r, it->second);
            total -= it->second - it->first + 1;
            it = blocks.erase(it);   // viz: eat
        }
        blocks.emplace_hint(it, l, r);
        total += r - l + 1;
        out += to_string(blocks.size()) + ' ' + to_string(total) + '\n';   // viz: put
    }
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
