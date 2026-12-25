#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define WORDS 13
static unsigned long long basis[800][WORDS];
static char have[800];
static const int* price_of;

static int add_row(unsigned long long* v, int n) {
    for (int b = n - 1; b >= 0; b--) {
        if (!(v[b >> 6] >> (b & 63) & 1)) continue;
        if (!have[b]) {
            have[b] = 1;
            memcpy(basis[b], v, sizeof(basis[b]));
            return 1;
        }
        for (int w = 0; w <= b >> 6; w++) v[w] ^= basis[b][w];
    }
    return 0;
}

static int by_price(const void* a, const void* b) {
    return price_of[*(const int*)a] - price_of[*(const int*)b];
}

/* checks[k][i] is '1' when check k names dowel i. Returns the dowels cut and writes the total price. */
int cheapest_inspection(int n, int m, char checks[][801], const int* cost, long long* total) {
    for (int k = 0; k < m; k++) {
        unsigned long long v[WORDS] = {0};
        for (int i = 0; i < n; i++)
            if (checks[k][i] == '1') v[i >> 6] |= 1ULL << (i & 63);
        add_row(v, n);
    }
    int order[800];
    for (int i = 0; i < n; i++) order[i] = i;
    price_of = cost;
    qsort(order, n, sizeof(int), by_price);
    int used = 0;
    *total = 0;
    for (int j = 0; j < n; j++) {
        unsigned long long v[WORDS] = {0};
        int i = order[j];
        v[i >> 6] |= 1ULL << (i & 63);
        if (add_row(v, n)) {
            used++;
            *total += cost[i];
        }
    }
    return used;
}

int main(void) {
    static char checks[800][801];
    static int cost[800];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &cost[i]);
    for (int k = 0; k < m; k++) scanf("%800s", checks[k]);
    long long total;
    int used = cheapest_inspection(n, m, checks, cost, &total);
    printf("%d %lld\n", used, total);
    return 0;
}
