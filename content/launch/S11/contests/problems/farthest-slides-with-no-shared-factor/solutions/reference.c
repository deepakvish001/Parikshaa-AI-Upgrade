#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int count_of[100001];
static int* divisors[100001];
static int sizes[100001];

static void prepare(int x) {
    if (divisors[x]) return;
    int list[64];
    list[0] = 1;
    int size = 1, rest = x;
    for (int p = 2; rest > 1; p++) {
        if ((long long)p * p > rest) p = rest;
        if (rest % p != 0) continue;
        while (rest % p == 0) rest /= p;
        for (int k = 0; k < size; k++) list[size + k] = -list[k] * p;
        size *= 2;
    }
    divisors[x] = (int*)malloc(size * sizeof(int));
    memcpy(divisors[x], list, size * sizeof(int));
    sizes[x] = size;
}

static void change(int x, int delta) {
    for (int k = 0; k < sizes[x]; k++) count_of[abs(divisors[x][k])] += delta;
}

/* Returns the best distance (0 when no pair works) and writes the smallest start. */
int farthest_pair(int n, const int* a, int* best_start) {
    for (int i = 0; i < n; i++) {
        prepare(a[i]);
        change(a[i], 1);
    }
    int best = 0, start = 0, low = 0;
    for (int i = 0; i < n; i++) {
        int need = i + best + 1;
        while (low < need && low < n) change(a[low++], -1);
        while (low < n) {
            long long coprime = 0;
            for (int k = 0; k < sizes[a[i]]; k++) {
                int d = divisors[a[i]][k];
                coprime += d > 0 ? count_of[d] : -count_of[-d];
            }
            if (coprime <= 0) break;
            best++;
            start = i + 1;
            change(a[low++], -1);
        }
    }
    *best_start = start;
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int start;
    int best = farthest_pair(n, a, &start);
    if (best == 0) printf("-1\n");
    else printf("%d %d\n", best, start);
    free(a);
    return 0;
}
