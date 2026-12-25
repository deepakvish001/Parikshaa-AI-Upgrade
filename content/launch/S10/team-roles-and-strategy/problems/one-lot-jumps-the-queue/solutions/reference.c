#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* d[i], c[i]: scale minutes and cut-off of lot i+1. Returns the on-time count, writes the moved lot or 0. */
int jump_queue(int n, const int* d, const int* c, int* lot) {
    static int tree[10002];
    int top = 10001;
    long long* spare = malloc(n * sizeof(long long));
    long long clock = 0;
    int later = 0;
    for (int i = 0; i < n; i++) {
        clock += d[i];
        spare[i] = c[i] - clock;
        if (spare[i] >= 0) later++;
    }
    int best = later, earlier = 0;
    *lot = 0;
    for (int j = 0; j < n; j++) {
        if (spare[j] >= 0) later--;
        int below = 0;
        for (int at = d[j]; at > 0; at &= at - 1) below += tree[at];
        int got = later + earlier - below + (d[j] <= c[j] ? 1 : 0);
        if (got > best) { best = got; *lot = j + 1; }
        if (spare[j] >= 0) {
            earlier++;
            for (int at = (spare[j] < top - 1 ? (int)spare[j] : top - 1) + 1; at <= top; at += at & -at) tree[at]++;
        }
    }
    free(spare);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* d = malloc(n * sizeof(int));
    int* c = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    int lot = 0;
    int good = jump_queue(n, d, c, &lot);
    printf("%d %d\n", good, lot);
    return 0;
}
