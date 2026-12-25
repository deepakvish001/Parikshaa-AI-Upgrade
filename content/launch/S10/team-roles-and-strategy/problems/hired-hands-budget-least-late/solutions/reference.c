#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int d, t, s, c; } Lot;
static int by_due(const void* a, const void* b) {
    int x = ((const Lot*)a)->d, y = ((const Lot*)b)->d;
    return (x > y) - (x < y);
}
static int fits(const Lot* lots, int n, long long late, long long budget, int* price, int* left) {
    long long used = 0, cost = 0;
    int size = 0;
    for (int i = 0; i < n; i++) {
        used += lots[i].t;
        if (lots[i].s > 0) {
            int at = size++;
            while (at > 0 && price[(at - 1) / 2] > lots[i].c) {
                price[at] = price[(at - 1) / 2];
                left[at] = left[(at - 1) / 2];
                at = (at - 1) / 2;
            }
            price[at] = lots[i].c;
            left[at] = lots[i].s;
        }
        while (used > lots[i].d + late) {
            if (size == 0) return 0;
            long long take = used - lots[i].d - late;
            if (take > left[0]) take = left[0];
            used -= take;
            cost += take * price[0];
            left[0] -= (int)take;
            if (left[0] == 0) {
                int p = price[--size], l = left[size], at = 0;
                while (2 * at + 1 < size) {
                    int child = 2 * at + 1;
                    if (child + 1 < size && price[child + 1] < price[child]) child++;
                    if (price[child] >= p) break;
                    price[at] = price[child];
                    left[at] = left[child];
                    at = child;
                }
                price[at] = p;
                left[at] = l;
            }
        }
        if (cost > budget) return 0;
    }
    return 1;
}

/* lot i: t[i] minutes, truck at d[i], at most s[i] minutes can be saved at c[i] rupees each */
long long least_late(int n, long long budget, const int* t, const int* d, const int* s, const int* c) {
    Lot* lots = (Lot*)malloc(n * sizeof(Lot));
    int* price = (int*)malloc(n * sizeof(int));
    int* left = (int*)malloc(n * sizeof(int));
    long long low = 0, high = 0;
    for (int i = 0; i < n; i++) {
        lots[i].d = d[i];
        lots[i].t = t[i];
        lots[i].s = s[i];
        lots[i].c = c[i];
        high += t[i];
    }
    qsort(lots, n, sizeof(Lot), by_due);
    while (low < high) {
        long long mid = (low + high) / 2;
        if (fits(lots, n, mid, budget, price, left)) high = mid;
        else low = mid + 1;
    }
    free(lots);
    free(price);
    free(left);
    return low;
}

int main(void) {
    int n;
    long long budget;
    if (scanf("%d %lld", &n, &budget) != 2) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    int* d = (int*)malloc(n * sizeof(int));
    int* s = (int*)malloc(n * sizeof(int));
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d %d", &t[i], &d[i], &s[i], &c[i]);
    printf("%lld\n", least_late(n, budget, t, d, s, c));
    free(t);
    free(d);
    free(s);
    free(c);
    return 0;
}
