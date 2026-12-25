#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int a, b, w;
} Trail;

static int harder_first(const void* x, const void* y) {
    return ((const Trail*)y)->w - ((const Trail*)x)->w;
}

/* Trail i joins a[i] and b[i] with difficulty w[i]. */
long long count_treks(int n, int m, const int* a, const int* b, const int* w) {
    Trail* order = (Trail*)malloc((size_t)m * sizeof(Trail));
    for (int i = 0; i < m; i++) {
        order[i].a = a[i];
        order[i].b = b[i];
        order[i].w = w[i];
    }
    qsort(order, m, sizeof(Trail), harder_first);
    int words = n / 64 + 1;
    unsigned long long* reach = (unsigned long long*)calloc((size_t)(n + 1) * words, 8);
    unsigned long long** old = (unsigned long long**)calloc(n + 1, sizeof(*old));
    int* mark = (int*)calloc(n + 1, sizeof(int));
    int i = 0, round = 0;
    while (i < m) {
        int j = i;
        while (j < m && order[j].w == order[i].w) j++;
        round++;
        for (int k = i; k < j; k++) {
            for (int side = 0; side < 2; side++) {
                int camp = side ? order[k].b : order[k].a;
                if (mark[camp] == round) continue;
                mark[camp] = round;
                if (!old[camp]) old[camp] = (unsigned long long*)malloc((size_t)words * 8);
                memcpy(old[camp], reach + (size_t)camp * words, (size_t)words * 8);
            }
        }
        for (int k = i; k < j; k++) {
            int u = order[k].a, v = order[k].b;
            for (int s = 0; s < words; s++) {
                reach[(size_t)u * words + s] |= old[v][s];
                reach[(size_t)v * words + s] |= old[u][s];
            }
            reach[(size_t)u * words + v / 64] |= 1ULL << (v % 64);
            reach[(size_t)v * words + u / 64] |= 1ULL << (u % 64);
        }
        i = j;
    }
    long long total = 0;
    for (int camp = 1; camp <= n; camp++) {
        for (int s = 0; s < words; s++) total += __builtin_popcountll(reach[(size_t)camp * words + s]);
        if (reach[(size_t)camp * words + camp / 64] >> (camp % 64) & 1) total--;
    }
    return total;
}

int main(void) {
    static int a[45005], b[45005], w[45005];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &a[i], &b[i], &w[i]);
    printf("%lld\n", count_treks(n, m, a, b, w));
    return 0;
}
