#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* xs[i] and ks[i] belong to visitor i. Write each prize into prizes. */
void kth_prizes(int n, const int* coupons, int q, const int* xs, const int* ks, int* prizes) {
    int (*child)[2] = calloc(30 * n + 2, sizeof(*child));
    int* below = (int*)calloc(30 * n + 2, sizeof(int));
    int nodes = 1;
    for (int i = 0; i < n; i++) {
        int node = 1;
        for (int b = 29; b >= 0; b--) {
            int bit = (coupons[i] >> b) & 1;
            if (!child[node][bit]) child[node][bit] = ++nodes;
            node = child[node][bit];
            below[node]++;
        }
    }
    for (int i = 0; i < q; i++) {
        int node = 1, prize = 0, left = ks[i];
        for (int b = 29; b >= 0; b--) {
            int bit = (xs[i] >> b) & 1;
            int high = child[node][bit ^ 1];
            if (below[high] >= left) {
                node = high;
                prize |= 1 << b;
            } else {
                left -= below[high];
                node = child[node][bit];
            }
        }
        prizes[i] = prize;
    }
    free(child);
    free(below);
}

int main(void) {
    static int coupons[30005], xs[30005], ks[30005], prizes[30005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &coupons[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &xs[i], &ks[i]);
    kth_prizes(n, coupons, q, xs, ks, prizes);
    for (int i = 0; i < q; i++) printf("%d\n", prizes[i]);
    return 0;
}
