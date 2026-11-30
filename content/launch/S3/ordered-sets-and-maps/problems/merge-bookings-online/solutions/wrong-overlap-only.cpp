#include <bits/stdc++.h>
using namespace std;

// Bug: joins 2 bookings only when they share a second (>= l and <= r) and forgets that
// touching bookings, where one ends at second r and the next starts at r + 1, also form 1 block.
// The total is still right, but the number of blocks is too big.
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
        if (it != blocks.begin() && prev(it)->second >= l) --it;
        while (it != blocks.end() && it->first <= r) {
            l = min(l, it->first);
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
