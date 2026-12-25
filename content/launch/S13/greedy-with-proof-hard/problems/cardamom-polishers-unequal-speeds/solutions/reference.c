#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int kilos, rupees;
} Lot;

static int faster(const void* a, const void* b) { return *(const int*)b - *(const int*)a; }
static int dearer(const void* a, const void* b) { return ((const Lot*)b)->rupees - ((const Lot*)a)->rupees; }

/* Return the largest earning. speeds and lots may be sorted in place. */
long long best_value(int T, int m, int* speeds, int n, Lot* lots) {
    long long limit[105] = {0};   /* limit[k]: what k lots can get together */
    long long largest[105] = {0}; /* the m - 1 largest amounts so far, from large to small */
    qsort(speeds, m, sizeof(int), faster);
    qsort(lots, n, sizeof(Lot), dearer);
    for (int k = 0; k < m; k++) limit[k + 1] = limit[k] + (long long)speeds[k] * T;
    int many = 0;
    long long used = 0, earned = 0;
    for (int i = 0; i < n; i++) {
        long long room = limit[m] - used, before = 0;
        for (int k = 0; k < many; k++) {
            if (limit[k + 1] - before < room) room = limit[k + 1] - before;
            before += largest[k];
        }
        if (limit[many + 1] - before < room) room = limit[many + 1] - before;
        long long give = lots[i].kilos < room ? lots[i].kilos : room;
        used += give;
        earned += give * lots[i].rupees;
        int place = many;
        while (place > 0 && largest[place - 1] < give) {
            largest[place] = largest[place - 1];
            place--;
        }
        largest[place] = give;
        if (many < m - 1) many++;
    }
    return earned;
}

int main(void) {
    int n, m, T;
    if (scanf("%d %d %d", &n, &m, &T) != 3) return 0;
    int* speeds = (int*)malloc(m * sizeof(int));
    Lot* lots = (Lot*)malloc(n * sizeof(Lot));
    for (int j = 0; j < m; j++) scanf("%d", &speeds[j]);
    for (int i = 0; i < n; i++) scanf("%d %d", &lots[i].kilos, &lots[i].rupees);
    printf("%lld\n", best_value(T, m, speeds, n, lots));
    free(speeds);
    free(lots);
    return 0;
}
