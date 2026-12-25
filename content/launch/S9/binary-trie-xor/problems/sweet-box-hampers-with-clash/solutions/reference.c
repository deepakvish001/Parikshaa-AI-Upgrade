#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int child[2100100][2], latest_[2100100];

long long lively_hampers(int n, int k, const int* a) {
    int used = 1, best = 0;
    long long total = 0;
    for (int r = 1; r <= n; r++) {
        int value = a[r - 1];
        int node = 0, partner = 0;
        for (int b = 20; b >= 0; b--) {
            int bit = (value >> b) & 1;
            if ((k >> b) & 1) {
                node = child[node][1 - bit];
            } else {
                if (latest_[child[node][1 - bit]] > partner) partner = latest_[child[node][1 - bit]];
                node = child[node][bit];
            }
            if (!node) break;
        }
        if (node && latest_[node] > partner) partner = latest_[node];
        if (partner > best) best = partner;
        total += best;
        node = 0;
        for (int b = 20; b >= 0; b--) {
            int bit = (value >> b) & 1;
            if (!child[node][bit]) child[node][bit] = used++;
            node = child[node][bit];
            latest_[node] = r;
        }
    }
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", lively_hampers(n, k, a));
    free(a);
    return 0;
}
