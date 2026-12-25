#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A tree over positions; each node keeps the two largest and two smallest weights below it. */
typedef struct { int h1, h2, l1, l2; } Node;

static Node tree[1 << 19];

static void feed(Node* a, int x) {
    if (x > a->h1) {
        a->h2 = a->h1;
        a->h1 = x;
    } else if (x > a->h2) a->h2 = x;
    if (x < a->l1) {
        a->l2 = a->l1;
        a->l1 = x;
    } else if (x < a->l2) a->l2 = x;
}

static void join(Node* out, const Node* b) {
    if (b->h1 > out->h1) {
        out->h2 = out->h1 > b->h2 ? out->h1 : b->h2;
        out->h1 = b->h1;
    } else if (b->h1 > out->h2) out->h2 = b->h1;
    if (b->l1 < out->l1) {
        out->l2 = out->l1 < b->l2 ? out->l1 : b->l2;
        out->l1 = b->l1;
    } else if (b->l1 < out->l2) out->l2 = b->l1;
}

long long count_calm(int n, int d, const int* w) {
    const Node empty = {0, 0, 2000000000, 2000000000};
    int base = 1;
    while (base < n) base *= 2;
    for (int i = 0; i < 2 * base; i++) tree[i] = empty;
    for (int i = 0; i < n; i++) feed(&tree[base + i], w[i]);
    for (int i = base - 1; i > 0; i--) {
        tree[i] = tree[2 * i];
        join(&tree[i], &tree[2 * i + 1]);
    }
    long long total = 0;
    int left = 0;
    for (int right = 0; right < n; right++) {
        while (right - left > 1) {
            Node got = empty;
            for (int a = base + left, b = base + right + 1; a < b; a >>= 1, b >>= 1) {
                if (a & 1) join(&got, &tree[a++]);
                if (b & 1) join(&got, &tree[--b]);
            }
            if (got.h2 - got.l1 <= d || got.h1 - got.l2 <= d) break;
            left++;
        }
        total += right - left + 1;
    }
    return total;
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%lld\n", count_calm(n, d, w));
    return 0;
}
