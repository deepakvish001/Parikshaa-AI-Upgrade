#include <stdio.h>
#include <stdlib.h>

/* A small min-heap of long long values. */
typedef struct {
    long long *a;
    int size;
} Heap;

static void heap_push(Heap *hp, long long x) {
    int i = hp->size++;
    hp->a[i] = x;
    while (i > 0 && hp->a[(i - 1) / 2] > hp->a[i]) {
        long long t = hp->a[i];
        hp->a[i] = hp->a[(i - 1) / 2];
        hp->a[(i - 1) / 2] = t;
        i = (i - 1) / 2;
    }
}

static long long heap_pop(Heap *hp) {
    long long top = hp->a[0];
    hp->a[0] = hp->a[--hp->size];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, m = i;
        if (l < hp->size && hp->a[l] < hp->a[m]) m = l;
        if (r < hp->size && hp->a[r] < hp->a[m]) m = r;
        if (m == i) break;
        long long t = hp->a[i];
        hp->a[i] = hp->a[m];
        hp->a[m] = t;
        i = m;
    }
    return top;
}

/* Walk the road. Every climb first takes a tow; the k biggest climbs so far keep their tows
   (a min-heap of size k). When there are k + 1, the smallest one is paid with energy instead. */
int furthest_point(const long long *h, int n, long long E, int k) {
    Heap tows = {malloc((n + 1) * sizeof(long long)), 0};
    long long left = E;
    int ans = n - 1;
    for (int i = 0; i + 1 < n; i++) {
        long long d = h[i + 1] - h[i];
        if (d <= 0) continue;
        heap_push(&tows, d);
        if (tows.size > k) {
            left -= heap_pop(&tows);
            if (left < 0) {
                ans = i;
                break;
            }
        }
    }
    free(tows.a);
    return ans;
}

/* Energy to reach the last point: every climb, minus the k biggest ones (they get the tows). */
long long least_energy(const long long *h, int n, int k) {
    Heap top = {malloc((n + 1) * sizeof(long long)), 0};
    long long total = 0, kept = 0;
    for (int i = 0; i + 1 < n; i++) {
        long long d = h[i + 1] - h[i];
        if (d <= 0) continue;
        total += d;
        heap_push(&top, d);
        kept += d;
        if (top.size > k) kept -= heap_pop(&top);
    }
    free(top.a);
    return total - kept;
}

int main(void) {
    int n, k;
    long long E;
    if (scanf("%d %lld %d", &n, &E, &k) != 3) return 0;
    long long *h = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    printf("%d %lld\n", furthest_point(h, n, E, k), least_energy(h, n, k));
    return 0;
}
