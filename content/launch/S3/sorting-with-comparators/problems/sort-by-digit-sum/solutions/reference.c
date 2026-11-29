#include <stdio.h>
#include <stdlib.h>

/* 1 struct per number: the digit sum, computed once, and the value as a long long. */
typedef struct {
    int key;
    long long value;
} Item;

static int cmp_item(const void *pa, const void *pb) {
    const Item *a = pa, *b = pb;
    if (a->key != b->key) return a->key < b->key ? -1 : 1;
    if (a->value != b->value) return a->value < b->value ? -1 : 1;
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Item *it = malloc(sizeof(Item) * (size_t)n);
    for (int i = 0; i < n; i++) {
        long long v;
        if (scanf("%lld", &v) != 1) return 0;
        int s = 0;
        for (long long x = v; x > 0; x /= 10) s += (int)(x % 10);
        it[i].key = s;
        it[i].value = v;
    }
    qsort(it, (size_t)n, sizeof(Item), cmp_item);
    char *out = malloc((size_t)n * 21 + 2);
    size_t len = 0;
    for (int i = 0; i < n; i++) len += (size_t)sprintf(out + len, "%lld ", it[i].value);
    out[len - 1] = '\n';
    fwrite(out, 1, len, stdout);
    free(out);
    free(it);
    return 0;
}
