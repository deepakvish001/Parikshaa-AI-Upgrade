#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long shift, low, high, base, turn; } Block;
static long long lower_of(long long x, long long y) { return x < y ? x : y; }
static long long upper_of(long long x, long long y) { return x > y ? x : y; }
static Block leaf_block(long long v, long long c) {
    long long base = upper_of(0, v - c);
    Block b = {v, lower_of(c, upper_of(0, v)), upper_of(0, lower_of(c, c + v)), base, c - (upper_of(0, v) - base)};
    return b;
}
static Block join_blocks(Block p, Block s, long long c) {
    long long low = lower_of(s.high, upper_of(s.low, p.low + s.shift));
    long long high = lower_of(s.high, upper_of(s.low, p.high + s.shift));
    long long at0 = p.base + s.base + upper_of(0, p.low - s.turn);
    long long atc = p.base + c - p.turn + s.base + upper_of(0, p.high - s.turn);
    Block b = {p.shift + s.shift, low, high, at0, c - (atc - at0)};
    return b;
}
/* requests[k] is {1, i, v, 0} or {2, l, r, x}. Writes parcels and returned for every request of type 2; returns how many. */
int shelf_report(int n, long long c, const long long* a, int q, long long requests[][4], long long* parcels, long long* returned) {
    int size = 1, found = 0;
    while (size < n) size *= 2;
    Block* tree = (Block*)malloc(2 * size * sizeof(Block));
    Block identity = {0, 0, c, 0, c};
    for (int i = 0; i < 2 * size; i++) tree[i] = identity;
    for (int i = 0; i < n; i++) tree[size + i] = leaf_block(a[i], c);
    for (int i = size - 1; i > 0; i--) tree[i] = join_blocks(tree[2 * i], tree[2 * i + 1], c);
    for (int k = 0; k < q; k++) {
        if (requests[k][0] == 1) {
            int i = size + (int)requests[k][1] - 1;
            tree[i] = leaf_block(requests[k][2], c);
            for (i /= 2; i > 0; i /= 2) tree[i] = join_blocks(tree[2 * i], tree[2 * i + 1], c);
            continue;
        }
        int lo = size + (int)requests[k][1] - 1, hi = size + (int)requests[k][2];
        long long x = requests[k][3], back = 0;
        int front[80], rear[80], f = 0, r = 0;
        for (; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) front[f++] = lo++;
            if (hi & 1) rear[r++] = --hi;
        }
        while (r > 0) front[f++] = rear[--r];
        for (int j = 0; j < f; j++) {
            Block b = tree[front[j]];
            back += b.base + upper_of(0, x - b.turn);
            x = lower_of(b.high, upper_of(b.low, x + b.shift));
        }
        parcels[found] = x;
        returned[found++] = back;
    }
    free(tree);
    return found;
}

int main(void) {
    int n, q;
    long long c;
    if (scanf("%d %lld %d", &n, &c, &q) != 3) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long (*requests)[4] = malloc(q * sizeof(*requests));
    for (int k = 0; k < q; k++) {
        requests[k][3] = 0;
        scanf("%lld", &requests[k][0]);
        int more = requests[k][0] == 1 ? 2 : 3;
        for (int j = 1; j <= more; j++) scanf("%lld", &requests[k][j]);
    }
    long long* parcels = (long long*)malloc(q * sizeof(long long));
    long long* returned = (long long*)malloc(q * sizeof(long long));
    int found = shelf_report(n, c, a, q, requests, parcels, returned);
    for (int k = 0; k < found; k++) printf("%lld %lld\n", parcels[k], returned[k]);
    return 0;
}
