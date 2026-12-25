#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long price, gram;
} Pack;

static int by_rate(const void* a, const void* b) {
    const Pack* p = (const Pack*)a;
    const Pack* q = (const Pack*)b;
    long long left = p->price * q->gram, right = q->price * p->gram;
    return (left > right) - (left < right);
}

static int first_pack(const Pack* packs, int n, long long money, long long weight, long long limit) {
    int low = 0, high = n;
    while (low < high) {
        int mid = (low + high) / 2;
        if (packs[mid].price * weight - money * packs[mid].gram < limit)
            low = mid + 1;
        else
            high = mid;
    }
    return low;
}

/* pack i: price[i] rupees for gram[i] grams; offer k: x[k] rupees for y[k] grams. Fills lower[k] and equal[k]. */
void count_cheaper(int n, int q, const long long* price, const long long* gram, const long long* x, const long long* y,
                   int* lower, int* equal) {
    Pack* packs = (Pack*)malloc(n * sizeof(Pack));
    for (int i = 0; i < n; i++) {
        packs[i].price = price[i];
        packs[i].gram = gram[i];
    }
    qsort(packs, n, sizeof(Pack), by_rate);
    for (int k = 0; k < q; k++) {
        int start = first_pack(packs, n, x[k], y[k], 0);
        lower[k] = start;
        equal[k] = first_pack(packs, n, x[k], y[k], 1) - start;
    }
    free(packs);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* price = (long long*)malloc(n * sizeof(long long));
    long long* gram = (long long*)malloc(n * sizeof(long long));
    long long* x = (long long*)malloc(q * sizeof(long long));
    long long* y = (long long*)malloc(q * sizeof(long long));
    int* lower = (int*)malloc(q * sizeof(int));
    int* equal = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &price[i], &gram[i]);
    for (int k = 0; k < q; k++) scanf("%lld %lld", &x[k], &y[k]);
    count_cheaper(n, q, price, gram, x, y, lower, equal);
    for (int k = 0; k < q; k++) printf("%d %d\n", lower[k], equal[k]);
    free(price);
    free(gram);
    free(x);
    free(y);
    free(lower);
    free(equal);
    return 0;
}
