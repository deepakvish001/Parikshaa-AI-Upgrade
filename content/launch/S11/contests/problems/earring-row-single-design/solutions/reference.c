#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { unsigned long long key; int value; } Pair;

static int by_key(const void* a, const void* b) {
    unsigned long long x = ((const Pair*)a)->key, y = ((const Pair*)b)->key;
    return x < y ? -1 : x > y;
}

/* a tag that depends on the design and on a seed picked at run time */
static unsigned long long tag_of(unsigned long long x, unsigned long long seed) {
    x += seed + 0x9e3779b97f4a7c15ULL;
    x = (x ^ (x >> 30)) * 0xbf58476d1ce4e5b9ULL;
    x = (x ^ (x >> 27)) * 0x94d049bb133111ebULL;
    return x ^ (x >> 31);
}

/* design[0..n-1]; stretch i is ql[i]..qr[i], positions from 1. Fill answers[0..q-1]. */
void lonely_designs(int n, const int* design, int q, const int* ql, const int* qr, int* answers) {
    unsigned long long seed = (unsigned long long)time(NULL) * 2654435761ULL ^ (unsigned long long)(size_t)answers;
    unsigned long long* prefix = (unsigned long long*)calloc(n + 1, sizeof(unsigned long long));
    Pair* known = (Pair*)malloc(n * sizeof(Pair));
    for (int i = 0; i < n; i++) {
        unsigned long long t = tag_of(design[i], seed);
        prefix[i + 1] = prefix[i] ^ t;
        known[i].key = t;
        known[i].value = design[i];
    }
    qsort(known, n, sizeof(Pair), by_key);
    for (int i = 0; i < q; i++) {
        unsigned long long mix = prefix[qr[i]] ^ prefix[ql[i] - 1];
        if (mix == 0) {
            answers[i] = 0;
            continue;
        }
        Pair want = {mix, 0};
        Pair* found = (Pair*)bsearch(&want, known, n, sizeof(Pair), by_key);
        answers[i] = found ? found->value : -1;
    }
    free(prefix);
    free(known);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* design = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &design[i]);
    int* ql = (int*)malloc(q * sizeof(int));
    int* qr = (int*)malloc(q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &ql[i], &qr[i]);
    lonely_designs(n, design, q, ql, qr, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    return 0;
}
