#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int head[30005], nxt[120005], to[120005], cost[120005], todo[30005];
static char seen[30005];

static int enough(int have, int n, int need, int s, const int* shops) {
    for (int i = 0; i <= n; i++) seen[i] = 0;
    int top = 0;
    todo[top++] = 1;
    seen[1] = 1;
    while (top > 0) {
        int x = todo[--top];
        for (int i = head[x]; i >= 0; i = nxt[i]) {
            if (!seen[to[i]] && (cost[i] & have) == cost[i]) {
                seen[to[i]] = 1;
                todo[top++] = to[i];
            }
        }
    }
    int got = 0;
    for (int i = 0; i < s; i++) got += seen[shops[i]];
    return got >= need;
}

/* Road j joins u[j] and v[j] and needs mask[j]. Return the smallest fee, or -1. */
int min_permit_fee(int n, int need, int s, const int* shops, int m, const int* u, const int* v, const int* mask) {
    for (int i = 0; i <= n; i++) head[i] = -1;
    int e = 0;
    for (int j = 0; j < m; j++) {
        to[e] = v[j];
        cost[e] = mask[j];
        nxt[e] = head[u[j]];
        head[u[j]] = e++;
        to[e] = u[j];
        cost[e] = mask[j];
        nxt[e] = head[v[j]];
        head[v[j]] = e++;
    }
    int have = (1 << 20) - 1;
    if (!enough(have, n, need, s, shops)) return -1;
    for (int bit = 19; bit >= 0; bit--) {
        int smaller = have & ~(1 << bit);
        if (enough(smaller, n, need, s, shops)) have = smaller;
    }
    return have;
}

int main(void) {
    static int shops[30005], u[60005], v[60005], mask[60005];
    int n, m, s, need;
    if (scanf("%d %d %d %d", &n, &m, &s, &need) != 4) return 0;
    for (int i = 0; i < s; i++) scanf("%d", &shops[i]);
    for (int j = 0; j < m; j++) scanf("%d %d %d", &u[j], &v[j], &mask[j]);
    printf("%d\n", min_permit_fee(n, need, s, shops, m, u, v, mask));
    return 0;
}
