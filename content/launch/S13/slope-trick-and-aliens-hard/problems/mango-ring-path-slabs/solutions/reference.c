#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a min-heap of long long */
typedef struct {
    long long* v;
    int n;
} Heap;

static void heap_push(Heap* h, long long x) {
    int i = h->n++;
    while (i > 0 && h->v[(i - 1) / 2] > x) {
        h->v[i] = h->v[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->v[i] = x;
}

static long long heap_pop(Heap* h) {
    long long top = h->v[0], x = h->v[--h->n];
    int i = 0;
    while (2 * i + 1 < h->n) {
        int j = 2 * i + 1;
        if (j + 1 < h->n && h->v[j + 1] < h->v[j]) j++;
        if (h->v[j] >= x) break;
        h->v[i] = h->v[j];
        i = j;
    }
    h->v[i] = x;
    return top;
}

/* The least cost when slab 1 is v high. left holds -(point + off), right holds point - off. */
static long long cost_at(long long v, int n, const long long* height, const long long* gap, Heap* left, Heap* right) {
    left->n = right->n = n + 1;
    for (int i = 0; i <= n; i++) {
        left->v[i] = -v;
        right->v[i] = v;
    }
    long long off = 0, total = llabs(v - height[0]);
    for (int i = 1; i < n; i++) {
        off += gap[i - 1];
        long long a = height[i];
        heap_push(left, -(a + off));
        long long top = -heap_pop(left) - off;
        heap_push(right, top - off);
        heap_push(right, a - off);
        long long low = heap_pop(right) + off;
        heap_push(left, -(low + off));
        total += top - low;
    }
    off += gap[n - 1];
    for (int i = 0; i < left->n; i++)
        if (-left->v[i] - off > v) total += -left->v[i] - off - v;
    for (int i = 0; i < right->n; i++)
        if (right->v[i] + off < v) total += v - right->v[i] - off;
    return total;
}

/* height[i] and gap[i] belong to slab i + 1, for i = 0..n-1. Returns the least cost. */
long long ring_cost(int n, const long long* height, const long long* gap) {
    Heap left, right;
    left.v = (long long*)malloc((2 * n + 5) * sizeof(long long));
    right.v = (long long*)malloc((2 * n + 5) * sizeof(long long));
    long long lo = height[0], hi = height[0];
    for (int i = 1; i < n; i++) {
        if (height[i] < lo) lo = height[i];
        if (height[i] > hi) hi = height[i];
    }
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if (cost_at(mid, n, height, gap, &left, &right) <= cost_at(mid + 1, n, height, gap, &left, &right)) hi = mid;
        else lo = mid + 1;
    }
    long long answer = cost_at(lo, n, height, gap, &left, &right);
    free(left.v);
    free(right.v);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* height = (long long*)malloc(n * sizeof(long long));
    long long* gap = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &height[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &gap[i]);
    printf("%lld\n", ring_cost(n, height, gap));
    free(height);
    free(gap);
    return 0;
}
