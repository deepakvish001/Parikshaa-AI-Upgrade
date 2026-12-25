#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long* a;
    int len, cap;
} Heap;

static void push(Heap* h, long long x) {
    if (h->len == h->cap) {
        h->cap = h->cap ? 2 * h->cap : 4;
        h->a = (long long*)realloc(h->a, h->cap * sizeof(long long));
    }
    int i = h->len++;
    while (i > 0 && h->a[(i - 1) / 2] > x) {
        h->a[i] = h->a[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->a[i] = x;
}

static long long pop(Heap* h) {
    long long top = h->a[0], x = h->a[--h->len];
    int i = 0;
    while (2 * i + 1 < h->len) {
        int c = 2 * i + 1;
        if (c + 1 < h->len && h->a[c + 1] < h->a[c]) c++;
        if (h->a[c] >= x) break;
        h->a[i] = h->a[c];
        i = c;
    }
    h->a[i] = x;
    return top;
}

/* A list of places; many = 0 asks a question. */
typedef struct {
    long long* place;
    int* many;
    int len;
} Log;

static void note(Log* g, long long p, int m) {
    g->place[g->len] = p;
    g->many[g->len++] = m;
}

static int by_place(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* Sums, over all questions, the distances from the asked place down to all points below it. */
static long long replay(const Log* g) {
    long long* places = (long long*)malloc((g->len + 1) * sizeof(long long));
    int size = 0;
    for (int j = 0; j < g->len; j++)
        if (g->many[j] != 0) places[size++] = g->place[j];
    qsort(places, size, sizeof(long long), by_place);
    long long* num = (long long*)calloc(size + 1, sizeof(long long));
    long long* summed = (long long*)calloc(size + 1, sizeof(long long));
    long long answer = 0;
    for (int j = 0; j < g->len; j++) {
        long long p = g->place[j];
        int i = 0, end = size;
        while (i < end) {
            int mid = (i + end) / 2;
            if (places[mid] < p) i = mid + 1;
            else end = mid;
        }
        if (g->many[j] != 0) {
            for (i++; i <= size; i += i & -i) {
                num[i] += g->many[j];
                summed[i] += p * g->many[j];
            }
        } else {
            for (; i > 0; i &= i - 1) answer += p * num[i] - summed[i];
        }
    }
    free(places);
    free(num);
    free(summed);
    return answer;
}

/* The cost of all bushes before bush i when bush i has height wanted[i], summed over i.
   sign = -1 walks the hedge from the other end with negated heights. */
static long long before(int n, int step, const int* a, const int* wanted, int sign) {
    Heap left = {0}, right = {0}; /* left: negated; true place in right = stored + off */
    Log g[2];
    for (int k = 0; k < 2; k++) {
        g[k].place = (long long*)malloc(4 * n * sizeof(long long));
        g[k].many = (int*)malloc(4 * n * sizeof(int));
        g[k].len = 0;
    }
    long long off = 0, total = 0, lowest = 0;
    for (int i = 0; i < n; i++) {
        int at = sign > 0 ? i : n - 1 - i;
        long long x = (long long)sign * a[at], v = (long long)sign * wanted[at];
        total += lowest;
        off += step;
        long long lo = i == 0 ? x : -left.a[0], hi = i == 0 ? x : right.a[0] + off;
        if (i > 0 && v < lo) note(&g[0], -v, 0);
        if (i > 0 && v > hi) note(&g[1], v - off, 0);
        int l = 1, r = 1;
        if (x < lo) {
            lowest += lo - x;
            pop(&left);
            push(&right, lo - off);
            note(&g[0], -lo, -1);
            note(&g[1], lo - off, 1);
            l = 2;
            r = 0;
        } else if (x > hi) {
            lowest += x - hi;
            pop(&right);
            push(&left, -hi);
            note(&g[1], hi - off, -1);
            note(&g[0], -hi, 1);
            l = 0;
            r = 2;
        }
        for (int k = 0; k < l; k++) push(&left, -x);
        for (int k = 0; k < r; k++) push(&right, x - off);
        if (l > 0) note(&g[0], -x, l);
        if (r > 0) note(&g[1], x - off, r);
    }
    for (int k = 0; k < 2; k++) {
        total += replay(&g[k]);
        free(g[k].place);
        free(g[k].many);
    }
    free(left.a);
    free(right.a);
    return total;
}

/* Returns the total cost of all n weeks. */
long long total_trim(int n, int step, const int* height, const int* promise) {
    long long total = before(n, step, height, promise, 1) + before(n, step, height, promise, -1);
    for (int i = 0; i < n; i++) total += abs(height[i] - promise[i]);
    return total;
}

int main(void) {
    int n, step;
    if (scanf("%d %d", &n, &step) != 2) return 0;
    int* height = (int*)malloc(n * sizeof(int));
    int* promise = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &height[i]);
    for (int i = 0; i < n; i++) scanf("%d", &promise[i]);
    printf("%lld\n", total_trim(n, step, height, promise));
    free(height);
    free(promise);
    return 0;
}
