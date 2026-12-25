#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int tree[1 << 17];
static int size;

static void put(int i, int value) {
    int x = size + i;
    tree[x] = value;
    for (x /= 2; x; x /= 2) tree[x] = tree[2 * x] > tree[2 * x + 1] ? tree[2 * x] : tree[2 * x + 1];
}

/* d[i] is the count for pole i+1. Writes the bundles into bu, bv, bt and returns their number, or -1. */
int hang_strings(int n, const int* d, int* bu, int* bv, int* bt) {
    long long total = 0, biggest = 0;
    for (int i = 0; i < n; i++) {
        total += d[i];
        if (d[i] > biggest) biggest = d[i];
    }
    if (total % 2 || 2 * biggest > total) return -1;
    long long half = total / 2;
    size = 1;
    while (size < n) size *= 2;
    for (int i = 0; i < n; i++) put(i, d[i]);
    int* need = (int*)malloc(n * sizeof(int));
    int* ring = (int*)malloc(n * sizeof(int));
    int top = 0, m = 0;
    for (int i = 0; i < n; i++) need[i] = d[i];
    for (int i = n - 1; i >= 0; i--)
        if (d[i]) ring[top++] = i;
    while (top > 0 && tree[1] < half) {
        int u = ring[--top];
        int v = ring[--top];
        put(u, 0);
        put(v, 0);
        long long t = half - tree[1];
        if (need[u] < t) t = need[u];
        if (need[v] < t) t = need[v];
        bu[m] = u + 1;
        bv[m] = v + 1;
        bt[m++] = (int)t;
        half -= t;
        int both[2] = {v, u};
        for (int k = 0; k < 2; k++) {
            int i = both[k];
            need[i] -= (int)t;
            put(i, need[i]);
            if (need[i]) ring[top++] = i;
        }
    }
    if (top > 0) {
        int big = 1;
        while (big < size) big = tree[2 * big] == tree[1] ? 2 * big : 2 * big + 1;
        big -= size;
        while (top > 0) {
            int i = ring[--top];
            if (i != big) {
                bu[m] = big + 1;
                bv[m] = i + 1;
                bt[m++] = need[i];
            }
        }
    }
    free(need);
    free(ring);
    return m;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* d = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    int* bu = (int*)malloc(2 * n * sizeof(int));
    int* bv = (int*)malloc(2 * n * sizeof(int));
    int* bt = (int*)malloc(2 * n * sizeof(int));
    int m = hang_strings(n, d, bu, bv, bt);
    if (m < 0) {
        printf("NO\n");
    } else {
        printf("YES\n%d\n", m);
        for (int i = 0; i < m; i++) printf("%d %d %d\n", bu[i], bv[i], bt[i]);
    }
    free(d);
    free(bu);
    free(bv);
    free(bt);
    return 0;
}
