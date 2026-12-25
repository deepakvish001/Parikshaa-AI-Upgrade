#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int root_of(int* up, int x) {
    while (up[x] != x) {
        up[x] = up[up[x]];
        x = up[x];
    }
    return x;
}

static int by_price(const void* p, const void* r) {
    int x = ((const int*)p)[4], y = ((const int*)r)[4];
    return (x > y) - (x < y);
}

long long cheapest_network(int n, int q, int (*offers)[5]) {
    int* group = malloc((n + 1) * sizeof(int));
    int* skip = malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) group[i] = skip[i] = i;
    qsort(offers, q, sizeof(offers[0]), by_price);
    long long total = 0;
    int parts = n;
    for (int o = 0; o < q; o++) {
        int w = offers[o][4];
        for (int block = 0; block < 4; block += 2) {
            int left = offers[o][block], right = offers[o][block + 1];
            for (int i = root_of(skip, left); i < right; i = root_of(skip, i + 1)) {
                int x = root_of(group, i), y = root_of(group, i + 1);
                if (x != y) {
                    group[x] = y;
                    total += w;
                    parts--;
                }
                skip[i] = i + 1;
            }
        }
        int x = root_of(group, offers[o][0]), y = root_of(group, offers[o][2]);
        if (x != y) {
            group[x] = y;
            total += w;
            parts--;
        }
    }
    free(group);
    free(skip);
    return parts == 1 ? total : -1;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int(*offers)[5] = malloc(q * sizeof(offers[0]));
    for (int i = 0; i < q; i++)
        for (int j = 0; j < 5; j++) scanf("%d", &offers[i][j]);
    printf("%lld\n", cheapest_network(n, q, offers));
    free(offers);
    return 0;
}
