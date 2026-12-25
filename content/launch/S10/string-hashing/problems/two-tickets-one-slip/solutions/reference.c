#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

typedef unsigned long long u64;
#define MODP ((1ULL << 61) - 1)
static u64 mulmod(u64 a, u64 b) {
    __uint128_t r = (__uint128_t)a * b;
    u64 x = (u64)(r & MODP) + (u64)(r >> 61);
    return x >= MODP ? x - MODP : x;
}
#define SIZE (1 << 19)
typedef struct { u64 key[SIZE]; long long val[SIZE]; } Table;
static long long* slot(Table* t, u64 key) {
    unsigned at = (unsigned)((key * 11400714819323198485ULL) >> 45);
    while (t->key[at] != 0 && t->key[at] != key + 1) at = (at + 1) & (SIZE - 1);
    t->key[at] = key + 1;
    return &t->val[at];
}
typedef struct { u64 h; const char* word; } Code;
static int byCode(const void* a, const void* b) {
    return strcmp(((const Code*)a)->word, ((const Code*)b)->word);
}

/* Return the number of pairs of entries that can be mixed up. */
long long close_pairs(int n, int m, char** tickets) {
    u64 base = ((u64)time(NULL) * 1000003ULL + (u64)(size_t)&n) % (MODP - 1000) + 500;
    u64* pw = (u64*)malloc((m + 1) * sizeof(u64));
    pw[0] = 1;
    for (int i = 0; i < m; i++) pw[i + 1] = mulmod(pw[i], base);
    Code* all = (Code*)malloc(n * sizeof(Code));
    for (int i = 0; i < n; i++) all[i].word = tickets[i];
    qsort(all, n, sizeof(Code), byCode);
    Table* byHash = (Table*)calloc(1, sizeof(Table));
    Table* holes = (Table*)calloc(1, sizeof(Table));
    long long* times = (long long*)malloc(n * sizeof(long long));
    int u = 0;
    for (int i = 0, j; i < n; i = j) {
        for (j = i; j < n && strcmp(all[j].word, all[i].word) == 0; j++) {}
        u64 h = 0;
        for (int k = 0; k < m; k++) h = (mulmod(h, base) + (u64)all[i].word[k]) % MODP;
        all[u].word = all[i].word;
        all[u].h = h;
        times[u] = j - i;
        *slot(byHash, h) = j - i;
        u++;
    }
    long long total = 0;
    for (int k = 0; k < u; k++) {
        const char* word = all[k].word;
        u64 h = all[k].h;
        long long c = times[k];
        for (int i = 0; i < m; i++) {
            u64 key = (h + MODP - mulmod((u64)word[i], pw[m - 1 - i])) % MODP;
            long long* s = slot(holes, key);
            total += c * *s;
            *s += c;
        }
        for (int i = 0; i + 1 < m; i++) {
            int d = word[i + 1] - word[i];
            if (d > 0) {
                u64 other = (h + mulmod((u64)d, (pw[m - 1 - i] + MODP - pw[m - 2 - i]) % MODP)) % MODP;
                total += c * *slot(byHash, other);
            }
        }
    }
    free(pw);
    free(all);
    free(times);
    free(byHash);
    free(holes);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char* store = (char*)malloc((size_t)n * (m + 1));
    char** tickets = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        tickets[i] = store + (size_t)i * (m + 1);
        scanf("%s", tickets[i]);
    }
    printf("%lld\n", close_pairs(n, m, tickets));
    return 0;
}
