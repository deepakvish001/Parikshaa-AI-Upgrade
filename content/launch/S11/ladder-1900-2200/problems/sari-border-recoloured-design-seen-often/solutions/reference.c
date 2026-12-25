#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M1 67108859LL
#define M2 67108837LL
#define BS 131101LL
static int N;
static int prv[60005], nxt_at[60005];
static long long p1[60005], p2[60005], keys[60005], sorted[60005];

typedef struct { int value, at; } Knot;

static int by_value(const void* a, const void* b) {
    const Knot *x = a, *y = b;
    if (x->value != y->value) return x->value < y->value ? -1 : 1;
    return x->at - y->at;
}

static int by_key(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static int first_bound(int m, long long key) {
    int low = 0, high = m;
    while (low < high) {
        int mid = (low + high) / 2;
        if (sorted[mid] < key) low = mid + 1;
        else high = mid;
    }
    return low;
}

static int first_place(int size, int k) {
    long long h1 = 0, h2 = 0;
    for (int i = 0; i < size; i++) {
        int v = prv[i] >= 0 ? i - prv[i] : 0;
        h1 = (h1 * BS + v) % M1;
        h2 = (h2 * BS + v) % M2;
    }
    int m = 0;
    for (int left = 0; left + size <= N; left++) {
        keys[m++] = h1 * M2 + h2;
        int right = left + size;
        if (right == N) break;
        int j = nxt_at[left];
        if (j < right) {
            h1 = (h1 - (j - left) * p1[right - 1 - j] % M1 + M1) % M1;
            h2 = (h2 - (j - left) * p2[right - 1 - j] % M2 + M2) % M2;
        }
        int add = prv[right] > left ? right - prv[right] : 0;
        h1 = (h1 * BS + add) % M1;
        h2 = (h2 * BS + add) % M2;
    }
    memcpy(sorted, keys, m * sizeof(long long));
    qsort(sorted, m, sizeof(long long), by_key);
    for (int left = 0; left < m; left++) {
        if (first_bound(m, keys[left] + 1) - first_bound(m, keys[left]) >= k) return left;
    }
    return -1;
}

/* Returns L and writes the start, counted from 1. */
int longest_design(int n, int k, const int* c, int* start) {
    N = n;
    Knot* knots = (Knot*)malloc(n * sizeof(Knot));
    for (int i = 0; i < n; i++) {
        knots[i].value = c[i];
        knots[i].at = i;
        prv[i] = -1;
        nxt_at[i] = n;
    }
    qsort(knots, n, sizeof(Knot), by_value);
    for (int i = 1; i < n; i++) {
        if (knots[i].value == knots[i - 1].value) {
            prv[knots[i].at] = knots[i - 1].at;
            nxt_at[knots[i - 1].at] = knots[i].at;
        }
    }
    free(knots);
    p1[0] = p2[0] = 1;
    for (int i = 1; i <= n; i++) {
        p1[i] = p1[i - 1] * BS % M1;
        p2[i] = p2[i - 1] * BS % M2;
    }
    int low = 1, high = n - k + 1;
    while (low < high) {
        int mid = (low + high + 1) / 2;
        if (first_place(mid, k) >= 0) low = mid;
        else high = mid - 1;
    }
    *start = first_place(low, k) + 1;
    return low;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    int start;
    int length = longest_design(n, k, c, &start);
    printf("%d %d\n", length, start);
    free(c);
    return 0;
}
