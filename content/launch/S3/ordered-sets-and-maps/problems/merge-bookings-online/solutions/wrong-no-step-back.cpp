#include <bits/stdc++.h>
using namespace std;

// Bug: starts the walk at upper_bound(l), the first block that starts after l, and never looks
// at the block just before it. A booking that starts inside an earlier block (or right after it)
// is not joined to that block, so it is counted as a new block and its seconds count twice.
int main() {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    map<long long, long long> blocks;
    long long total = 0;
    string out;
    for (int t = 0; t < n; t++) {
        long long l, r;
        if (scanf("%lld %lld", &l, &r) != 2) return 0;
        auto it = blocks.upper_bound(l);
        while (it != blocks.end() && it->first <= r + 1) {
            r = max(r, it->second);
            total -= it->second - it->first + 1;
            it = blocks.erase(it);
        }
        blocks[l] = r;
        total += r - l + 1;
        out += to_string(blocks.size()) + ' ' + to_string(total) + '\n';
    }
    fputs(out.c_str(), stdout);
    return 0;
}
