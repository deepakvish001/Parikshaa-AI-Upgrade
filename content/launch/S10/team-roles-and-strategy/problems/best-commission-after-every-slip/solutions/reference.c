#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int size;
static int *low, *lazy;
static long long* cheap;

static void shift(int x, int delta) {
    int v = size + x - 1;
    low[v] += delta;
    lazy[v] += delta;
    while (v > 1) {
        if (!(v & 1)) {
            low[v + 1] += delta;
            lazy[v + 1] += delta;
        }
        v >>= 1;
        low[v] = (low[2 * v] < low[2 * v + 1] ? low[2 * v] : low[2 * v + 1]) + lazy[v];
    }
}

static void put(int k, long long key) {
    int v = size + k;
    cheap[v] = key;
    for (v >>= 1; v > 0; v >>= 1) cheap[v] = cheap[2 * v] < cheap[2 * v + 1] ? cheap[2 * v] : cheap[2 * v + 1];
}

/* slip i says: d[i] is the last usable slot, p[i] the commission. Writes the n best totals. */
void best_after_each(int n, const int* d, const int* p, long long* answers) {
    int* due = (int*)malloc(n * sizeof(int));
    int* place = (int*)malloc(n * sizeof(int));
    int* upto = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) {
        due[i] = d[i] < n ? d[i] : n;
        upto[due[i]]++;
    }
    for (int x = 1; x <= n; x++) {
        next[x] = upto[x - 1];
        upto[x] += upto[x - 1];
    }
    for (int i = 0; i < n; i++) place[i] = next[due[i]]++;
    size = 1;
    while (size < n) size *= 2;
    low = (int*)malloc(2 * size * sizeof(int));
    lazy = (int*)calloc(2 * size, sizeof(int));
    cheap = (long long*)malloc(2 * size * sizeof(long long));
    long long none = 9000000000000000000LL;
    for (int v = 0; v < 2 * size; v++) {
        low[v] = 1000000000;
        cheap[v] = none;
    }
    for (int x = 1; x <= n; x++) low[size + x - 1] = x;
    for (int v = size - 1; v > 0; v--) low[v] = low[2 * v] < low[2 * v + 1] ? low[2 * v] : low[2 * v + 1];
    long long total = 0;
    for (int i = 0; i < n; i++) {
        total += p[i];
        put(place[i], p[i] * 100000LL + i);
        shift(due[i], -1);
        if (low[1] < 0) {
            int v = 1, want = 0;
            while (v < size) {
                want -= lazy[v];
                v *= 2;
                if (low[v] >= want) v++;
            }
            long long best = none;
            for (int l = size, r = size + upto[v - size + 1]; l < r; l >>= 1, r >>= 1) {
                if (l & 1) {
                    if (cheap[l] < best) best = cheap[l];
                    l++;
                }
                if (r & 1) {
                    --r;
                    if (cheap[r] < best) best = cheap[r];
                }
            }
            int out = (int)(best % 100000);
            total -= p[out];
            put(place[out], none);
            shift(due[out], 1);
        }
        answers[i] = total;
    }
    free(due);
    free(place);
    free(upto);
    free(next);
    free(low);
    free(lazy);
    free(cheap);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* d = (int*)malloc(n * sizeof(int));
    int* p = (int*)malloc(n * sizeof(int));
    long long* answers = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d %d", &d[i], &p[i]);
    best_after_each(n, d, p, answers);
    for (int i = 0; i < n; i++) printf("%lld\n", answers[i]);
    free(d);
    free(p);
    free(answers);
    return 0;
}
