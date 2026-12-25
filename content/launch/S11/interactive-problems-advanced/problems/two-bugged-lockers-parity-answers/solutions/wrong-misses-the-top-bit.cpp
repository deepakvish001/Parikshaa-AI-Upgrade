#include <bits/stdc++.h>
using namespace std;

static int hidden[2];
static int used = 0, limitQ = 0;

int ask(int l, int r, int bit) {
    if (++used > limitQ) {
        puts("Too many questions");
        exit(0);
    }
    int odd = 0;
    for (int x : hidden)
        if (l <= x && x <= r && (bit < 0 || (x >> bit & 1))) odd ^= 1;
    return odd;
}

pair<int, int> findPair(int n) {
    int differ = 0;
    for (int bit = 0; (n >> bit) > 1; bit++) {
        if (ask(1, n, bit)) differ |= 1 << bit;  // viz: bit
    }
    int lowBit = differ ? __builtin_ctz(differ) : 0;
    int lo = 1, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (ask(1, mid, lowBit)) hi = mid;  // viz: cut
        else lo = mid + 1;
    }
    int other = lo ^ differ;
    return {min(lo, other), max(lo, other)};
}

int main() {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        if (scanf("%d %d %d", &n, &hidden[0], &hidden[1]) != 3) return 0;
        used = 0;
        limitQ = 2 * (32 - __builtin_clz(n));
        auto [p, q] = findPair(n);
        printf("%d %d\n", p, q);
    }
    return 0;
}
