#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int from, to, pay;
} Shift;

#define NONE (1LL << 62)

static long long best_end[100005];

static int by_from(const void* x, const void* y) { return ((const Shift*)x)->from - ((const Shift*)y)->from; }

/* the least cost * 2^15 + number of sentries, or NONE; the tree keeps the best cost over ends >= h */
static long long cheapest(int hours, int m, const Shift* shifts, long long fee) {
    long long taken = 0, best = NONE;
    for (int i = 0; i <= hours + 1; i++) best_end[i] = NONE;
    for (int i = hours + 1; i <= hours + 1; i += i & -i) best_end[i] = 0;
    for (int i = 0; i < m; i++) {
        long long price = shifts[i].pay + fee, cost = NONE;
        if (price < 0) {
            taken += price * 32768 + 1;
            price = 0;
        } else {
            price = price * 32768 + 1;
        }
        for (int h = hours - (shifts[i].from - 1) + 1; h > 0; h -= h & -h)
            if (best_end[h] < cost) cost = best_end[h];
        if (cost == NONE) return NONE;
        cost += price;
        if (shifts[i].to == hours && cost < best) best = cost;
        for (int h = hours - shifts[i].to + 1; h <= hours + 1; h += h & -h)
            if (cost < best_end[h]) best_end[h] = cost;
    }
    return best == NONE ? NONE : best + taken;
}

/* Returns the least pay with exactly k sentries that watch every hour, or -1. May reorder shifts. */
long long least_pay(int hours, int m, int k, Shift* shifts) {
    qsort(shifts, m, sizeof(Shift), by_from);
    long long top = 0;
    for (int i = 0; i < m; i++)
        if (shifts[i].pay > top) top = shifts[i].pay;
    long long low = -top - 1, high = m * top + 1;
    long long total = cheapest(hours, m, shifts, high);
    if (total == NONE || (total & 32767) > k) return -1;
    while (low < high) {
        long long fee = low + (high - low) / 2;
        total = cheapest(hours, m, shifts, fee);
        if ((total & 32767) <= k) high = fee;
        else low = fee + 1;
    }
    return (cheapest(hours, m, shifts, low) >> 15) - low * k;
}

int main(void) {
    int hours, m, k;
    if (scanf("%d %d %d", &hours, &m, &k) != 3) return 0;
    Shift* shifts = (Shift*)malloc(m * sizeof(Shift));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &shifts[i].from, &shifts[i].to, &shifts[i].pay);
    printf("%lld\n", least_pay(hours, m, k, shifts));
    free(shifts);
    return 0;
}
