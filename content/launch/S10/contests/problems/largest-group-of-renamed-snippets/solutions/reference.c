#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long u64;
#define MOD ((1ULL << 61) - 1)

static u64 mulmod(u64 a, u64 b) {
    __uint128_t p = (__uint128_t)a * b;
    u64 r = (u64)(p & MOD) + (u64)(p >> 61);
    return r >= MOD ? r - MOD : r;
}

typedef struct {
    u64 key;
    int start;
} Item;

static int compare_items(const void* x, const void* y) {
    const Item* a = x;
    const Item* b = y;
    if (a->key != b->key) return a->key < b->key ? -1 : 1;
    return a->start - b->start;
}

static u64 value_at(const int* code, const int* prv, int i, int left, int n) {
    if (code[i] < 0) return n - code[i];
    return prv[i] >= left ? i - prv[i] : 0;
}

/* Returns the size of the largest group and writes its smallest start position. */
int clone_group(int n, int m, const int* code, int* start_out) {
    static int seen[100005];
    int* prv = malloc(n * sizeof(int));
    int* nxt = malloc(n * sizeof(int));
    u64* pw = malloc((n + 1) * sizeof(u64));
    Item* items = malloc(n * sizeof(Item));
    for (int i = 0; i < n; i++) {
        prv[i] = -1;
        nxt[i] = n;
        if (code[i] < 0) continue;
        if (seen[code[i]]) {
            prv[i] = seen[code[i]] - 1;
            nxt[prv[i]] = i;
        }
        seen[code[i]] = i + 1;
    }
    pw[0] = 1;
    for (int i = 1; i <= n; i++) pw[i] = mulmod(pw[i - 1], 911382323ULL);
    u64 total = 0;
    for (int i = 0; i < m; i++) total = (total + mulmod(value_at(code, prv, i, 0, n), pw[i])) % MOD;
    int windows = n - m + 1;
    for (int left = 0; left < windows; left++) {
        items[left].key = mulmod(total, pw[n - left]);
        items[left].start = left + 1;
        if (left + m == n) break;
        if (code[left] < 0) {
            total = (total + MOD - mulmod(n - code[left], pw[left])) % MOD;
        } else {
            int j = nxt[left];
            if (j < left + m) total = (total + MOD - mulmod(j - left, pw[j])) % MOD;
        }
        total = (total + mulmod(value_at(code, prv, left + m, left + 1, n), pw[left + m])) % MOD;
    }
    qsort(items, windows, sizeof(Item), compare_items);
    int best = 0, start = 0;
    for (int i = 0, j = 0; i < windows; i = j) {
        while (j < windows && items[j].key == items[i].key) j++;
        if (j - i > best || (j - i == best && items[i].start < start)) {
            best = j - i;
            start = items[i].start;
        }
    }
    free(prv);
    free(nxt);
    free(pw);
    free(items);
    *start_out = start;
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* code = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &code[i]);
    int start;
    int size = clone_group(n, m, code, &start);
    printf("%d %d\n", size, start);
    free(code);
    return 0;
}
