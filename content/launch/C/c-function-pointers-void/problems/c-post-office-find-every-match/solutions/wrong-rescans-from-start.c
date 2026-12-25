#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Parcel {
    char town[12];
    int weight;
};

typedef int (*Fits)(const void *item, const void *key);

static int tokenIs(const void *item, const void *key) {
    return *(const int *)item == *(const int *)key;
}

static int heavyEnough(const void *item, const void *key) {
    return ((const struct Parcel *)item)->weight >= *(const int *)key;
}

static int goesTo(const void *item, const void *key) {
    return strcmp(((const struct Parcel *)item)->town, key) == 0;
}

const void *findFrom(const void *base, size_t n, size_t size, size_t from,
                     const void *key, Fits fits) {
    const unsigned char *p = base;
    for (size_t i = 0; i < n; i++)
        if (fits(p + i * size, key) && i >= from) return p + i * size;
    return NULL;
}

static void report(const void *base, size_t n, size_t size, const void *key, Fits fits) {
    long long count = 0, first = 0, last = 0, sum = 0;
    size_t from = 0;
    const void *hit;
    while ((hit = findFrom(base, n, size, from, key, fits)) != NULL) {
        size_t i = (size_t)((const unsigned char *)hit - (const unsigned char *)base) / size;
        count++;
        if (first == 0) first = (long long)i + 1;
        last = (long long)i + 1;
        sum += (long long)i + 1;
        from = i + 1;
    }
    if (count) printf("%lld %lld %lld %lld\n", count, first, last, sum);
    else printf("0\n");
}

int main(void) {
    static int token[50000];
    static struct Parcel parcel[20000];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &token[i]);
    for (int i = 0; i < m; i++) scanf("%11s %d", parcel[i].town, &parcel[i].weight);
    while (q--) {
        char kind, town[12];
        int v;
        scanf(" %c", &kind);
        if (kind == 'S') {
            scanf("%11s", town);
            report(parcel, (size_t)m, sizeof parcel[0], town, goesTo);
        } else {
            scanf("%d", &v);
            if (kind == 'T') report(token, (size_t)n, sizeof token[0], &v, tokenIs);
            else report(parcel, (size_t)m, sizeof parcel[0], &v, heavyEnough);
        }
    }
    return 0;
}
