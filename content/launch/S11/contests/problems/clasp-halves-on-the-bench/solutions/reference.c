#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int block, r, l, id; } Order;

static int by_block(const void* a, const void* b) {
    const Order* x = (const Order*)a;
    const Order* y = (const Order*)b;
    if (x->block != y->block) return x->block - y->block;
    return x->block & 1 ? y->r - x->r : x->r - y->r;
}

/* half[0..n-1]; order i is ql[i]..qr[i], positions from 1. Fill answers[0..q-1]. */
void clasp_counts(int n, const int* half, int q, const int* ql, const int* qr, int* answers) {
    int root = 1;
    while ((long long)(root + 1) * (root + 1) <= q) root++;
    int width = n / root > 1 ? n / root : 1;
    Order* order = (Order*)malloc(q * sizeof(Order));
    for (int i = 0; i < q; i++) {
        order[i].l = ql[i] - 1;
        order[i].r = qr[i];
        order[i].block = ql[i] / width;
        order[i].id = i;
    }
    qsort(order, q, sizeof(Order), by_block);
    int* have = (int*)calloc(2 * n + 1, sizeof(int));
    int left = 0, right = 0, made = 0;
    for (int i = 0; i < q; i++) {
        int l = order[i].l, r = order[i].r;
        while (right < r || left > l) {
            int x = right < r ? half[right++] : half[--left];
            if (have[n + x] < have[n - x]) made++;
            have[n + x]++;
        }
        while (right > r || left < l) {
            int x = right > r ? half[--right] : half[left++];
            have[n + x]--;
            if (have[n + x] < have[n - x]) made--;
        }
        answers[order[i].id] = made;
    }
    free(order);
    free(have);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* half = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &half[i]);
    int* ql = (int*)malloc(q * sizeof(int));
    int* qr = (int*)malloc(q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &ql[i], &qr[i]);
    clasp_counts(n, half, q, ql, qr, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    return 0;
}
