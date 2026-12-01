#include <stdio.h>
#include <stdlib.h>

/* Two array heaps. sign = +1 makes a max-heap (low), sign = -1 a min-heap (high). */
typedef struct { int* a; int size; int sign; } Heap;

static int before(const Heap* h, int x, int y) { return h->sign > 0 ? x > y : x < y; }

static void hpush(Heap* h, int v) {
    int i = h->size++;
    h->a[i] = v;
    while (i > 0 && before(h, h->a[i], h->a[(i - 1) / 2])) {
        int t = h->a[i];
        h->a[i] = h->a[(i - 1) / 2];
        h->a[(i - 1) / 2] = t;
        i = (i - 1) / 2;
    }
}

static int hpop(Heap* h) {
    int top = h->a[0];
    h->a[0] = h->a[--h->size];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, m = i;
        if (l < h->size && before(h, h->a[l], h->a[m])) m = l;
        if (r < h->size && before(h, h->a[r], h->a[m])) m = r;
        if (m == i) break;
        int t = h->a[i];
        h->a[i] = h->a[m];
        h->a[m] = t;
        i = m;
    }
    return top;
}

long long middle_sum(const int* scores, int n) {
    Heap low = {malloc(sizeof(int) * (n + 1)), 0, +1};
    Heap high = {malloc(sizeof(int) * (n + 1)), 0, -1};
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int x = scores[i];
        if (low.size == 0 || x <= low.a[0]) hpush(&low, x);
        else hpush(&high, x);
        if (low.size > high.size + 1) hpush(&high, hpop(&low));
        else if (high.size > low.size) hpush(&low, hpop(&high));
        total += low.a[0];
    }
    free(low.a);
    free(high.a);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* s = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    printf("%lld\n", middle_sum(s, n));
    free(s);
    return 0;
}
