#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int size, top[600000], add[600000], last[100005], previous[100005];

static void pull(int node) {
    for (node >>= 1; node > 0; node >>= 1) {
        int left = top[2 * node], right = top[2 * node + 1];
        top[node] = (left > right ? left : right) + add[node];
    }
}

static void range_add(int lo, int hi, int delta) {
    int l = lo + size, r = hi + size;
    int first = l, final = r - 1;
    for (; l < r; l >>= 1, r >>= 1) {
        if (l & 1) { top[l] += delta; add[l] += delta; l++; }
        if (r & 1) { --r; top[r] += delta; add[r] += delta; }
    }
    pull(first);
    pull(final);
}

int max_pairs(int n, const int* a) {
    // TODO: your code here
    return 0;
}

int main(void) {
    // read the input, solve, print
    return 0;
}
