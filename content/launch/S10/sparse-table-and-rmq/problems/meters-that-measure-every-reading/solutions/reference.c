#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int common(int x, int y) {
    while (y != 0) {
        int t = x % y;
        x = y;
        y = t;
    }
    return x;
}

typedef struct {
    int value, place;
} Item;

static int by_value(const void* a, const void* b) {
    const Item* x = a;
    const Item* y = b;
    if (x->value != y->value) return x->value < y->value ? -1 : 1;
    return x->place - y->place;
}

static int below(const Item* s, int n, int value, int place) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (s[mid].value < value || (s[mid].value == value && s[mid].place < place)) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* Query j is l[j]..r[j], 1-based. Write its count in out[j]. */
void base_count(int n, const int* c, int q, const int* l, const int* r, int* out) {
    static int table[16][30000];
    static Item sorted[30000];
    for (int i = 0; i < n; i++) {
        table[0][i] = c[i];
        sorted[i].value = c[i];
        sorted[i].place = i;
    }
    for (int k = 1; (1 << k) <= n; k++)
        for (int i = 0; i + (1 << k) <= n; i++) table[k][i] = common(table[k - 1][i], table[k - 1][i + (1 << (k - 1))]);
    qsort(sorted, n, sizeof(Item), by_value);
    for (int j = 0; j < q; j++) {
        int k = 31 - __builtin_clz((unsigned)(r[j] - l[j] + 1));
        int g = common(table[k][l[j] - 1], table[k][r[j] - (1 << k)]);
        out[j] = below(sorted, n, g, r[j]) - below(sorted, n, g, l[j] - 1);
    }
}

int main(void) {
    static int c[30000], l[30000], r[30000], out[30000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &l[j], &r[j]);
    base_count(n, c, q, l, r, out);
    for (int j = 0; j < q; j++) printf("%d\n", out[j]);
    return 0;
}
