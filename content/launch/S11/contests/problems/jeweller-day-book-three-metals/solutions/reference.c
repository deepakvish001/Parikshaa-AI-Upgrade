#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long x, y; } Item;

static int byX(const void* a, const void* b) {
    long long u = ((const Item*)a)->x, v = ((const Item*)b)->x;
    return (u > v) - (u < v);
}
static int byValue(const void* a, const void* b) {
    long long u = *(const long long*)a, v = *(const long long*)b;
    return (u > v) - (u < v);
}
static long long *px, *ys, total;
static int *ranks, *bit, size;
static Item* work;

static void add(int i, int by) {
    for (; i <= size; i += i & -i) bit[i] += by;
}

static void solve(int low, int high) {
    if (high - low < 2) return;
    int mid = (low + high) / 2;
    solve(low, mid);
    solve(mid, high);
    for (int i = low; i < high; i++) {
        work[i].x = px[i];
        work[i].y = ranks[i];
    }
    qsort(work + low, mid - low, sizeof(Item), byX);
    qsort(work + mid, high - mid, sizeof(Item), byX);
    int at = low;
    for (int k = mid; k < high; k++) {
        while (at < mid && work[at].x <= work[k].x) add((int)work[at++].y, 1);
        for (int i = (int)work[k].y; i > 0; i -= i & -i) total += bit[i];
    }
    while (at > low) add((int)work[--at].y, -1);
}
/* gold[i], silver[i], copper[i] are the grams of day i. Returns the number of good stretches. */
long long good_stretches(int n, const int* gold, const int* silver, const int* copper) {
    size = n + 1;
    px = (long long*)calloc(size, sizeof(long long));
    long long* py = (long long*)calloc(size, sizeof(long long));
    for (int i = 0; i < n; i++) {
        px[i + 1] = px[i] + gold[i] - silver[i];
        py[i + 1] = py[i] + silver[i] - copper[i];
    }
    ys = (long long*)malloc(size * sizeof(long long));
    memcpy(ys, py, size * sizeof(long long));
    qsort(ys, size, sizeof(long long), byValue);
    ranks = (int*)malloc(size * sizeof(int));
    for (int i = 0; i < size; i++) {
        int low = 0, high = size;
        while (low < high) {
            int mid = (low + high) / 2;
            if (ys[mid] < py[i]) low = mid + 1;
            else high = mid;
        }
        ranks[i] = low + 1;
    }
    bit = (int*)calloc(size + 1, sizeof(int));
    work = (Item*)malloc(size * sizeof(Item));
    total = 0;
    solve(0, size);
    free(px); free(py); free(ys); free(ranks); free(bit); free(work);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* gold = (int*)malloc(n * sizeof(int));
    int* silver = (int*)malloc(n * sizeof(int));
    int* copper = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &gold[i], &silver[i], &copper[i]);
    printf("%lld\n", good_stretches(n, gold, silver, copper));
    free(gold); free(silver); free(copper);
    return 0;
}
