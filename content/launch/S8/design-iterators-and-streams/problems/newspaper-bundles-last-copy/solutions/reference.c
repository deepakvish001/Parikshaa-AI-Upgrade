#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int n, front;
    long long* left;
    const int* editions;
} Bundles;

Bundles* bundles_new(int n, const long long* counts, const int* editions) {
    Bundles* b = (Bundles*)calloc(1, sizeof(Bundles));
    b->n = n;
    b->editions = editions;
    b->left = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) b->left[i] = counts[i];
    return b;
}

int bundles_hand(Bundles* b, long long x) {
    while (b->front < b->n && b->left[b->front] < x) {
        x -= b->left[b->front];
        b->front++;
    }
    if (b->front == b->n) return -1;
    b->left[b->front] -= x;
    return b->editions[b->front];
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* counts = (long long*)malloc(n * sizeof(long long));
    int* editions = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld %d", &counts[i], &editions[i]);
    Bundles* b = bundles_new(n, counts, editions);
    while (q--) {
        long long x;
        scanf("%lld", &x);
        printf("%d\n", bundles_hand(b, x));
    }
    return 0;
}
