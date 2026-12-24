#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Both heaps are min-heaps; the lower half stores negated values. */
typedef struct { int n; long long sum; int* h; } Half;
typedef struct { Half low, high; } Planner;

static void half_push(Half* a, int v) {
    int i = a->n++;
    while (i > 0 && a->h[(i - 1) / 2] > v) {
        a->h[i] = a->h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    a->h[i] = v;
}

static int half_pop(Half* a) {
    int top = a->h[0];
    int v = a->h[--a->n];
    int i = 0;
    while (2 * i + 1 < a->n) {
        int c = 2 * i + 1;
        if (c + 1 < a->n && a->h[c + 1] < a->h[c]) c++;
        if (v <= a->h[c]) break;
        a->h[i] = a->h[c];
        i = c;
    }
    a->h[i] = v;
    return top;
}

Planner* planner_new(int capacity) {
    Planner* p = (Planner*)calloc(1, sizeof(Planner));
    p->low.h = (int*)malloc((capacity + 2) * sizeof(int));
    p->high.h = (int*)malloc((capacity + 2) * sizeof(int));
    return p;
}

void planner_add(Planner* p, int x, int* spot, long long* total) {
    Half* low = &p->low;
    Half* high = &p->high;
    if (low->n > 0 && x > -low->h[0]) {
        half_push(high, x);
        high->sum += x;
    } else {
        half_push(low, -x);
        low->sum += x;
    }
    if (low->n > high->n + 1) {
        int v = -half_pop(low);
        half_push(high, v);
        low->sum -= v;
        high->sum += v;
    } else if (high->n > low->n) {
        int v = half_pop(high);
        half_push(low, -v);
        high->sum -= v;
        low->sum += v;
    }
    int s = -low->h[0];
    *spot = s;
    *total = (long long)s * low->n - low->sum + high->sum - (long long)s * high->n;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    Planner* p = planner_new(q);
    for (int i = 0; i < q; i++) {
        int x, spot = 0;
        long long total = 0;
        scanf("%d", &x);
        planner_add(p, x, &spot, &total);
        printf("%d %lld\n", spot, total);
    }
    return 0;
}
