#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define LOW (-(1LL << 60))
static int child[2][1100000];
static long long top[1100000];
static int size_used = 2;
static void insert_key(int key, long long value) {
    int node = 1;
    if (value > top[node]) top[node] = value;
    for (int bit = 19; bit >= 0; bit--) {
        int side = key >> bit & 1;
        if (!child[side][node]) {
            top[size_used] = LOW;
            child[side][node] = size_used++;
        }
        node = child[side][node];
        if (value > top[node]) top[node] = value;
    }
}
/* x and v are 0-based. Returns the largest money from lucky bundles. */
long long best_sale(int n, int k, const int* x, const int* v) {
    top[1] = LOW;
    insert_key(0, 0);
    int prefix = 0;
    long long money = 0, best = 0;
    for (int i = 0; i < n; i++) {
        prefix ^= x[i];
        money += v[i];
        int node = 1;
        long long found = LOW;
        for (int bit = 19; bit >= 0 && node; bit--) {
            int side = prefix >> bit & 1;
            if (k >> bit & 1) {
                node = child[side ^ 1][node];
            } else {
                int other = child[side ^ 1][node];
                if (other && top[other] > found) found = top[other];
                node = child[side][node];
            }
        }
        if (node && top[node] > found) found = top[node];
        if (money + found > best) best = money + found;
        insert_key(prefix, best - money);
    }
    return best;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &x[i]);
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    printf("%lld\n", best_sale(n, k, x, v));
    free(x);
    free(v);
    return 0;
}
