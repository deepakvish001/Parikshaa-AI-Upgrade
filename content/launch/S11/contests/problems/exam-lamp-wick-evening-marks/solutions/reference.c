#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long key, weight;
} Point;

static void push(Point* h, int* size, long long key, long long weight) {
    int i = (*size)++;
    while (i > 0 && h[(i - 1) / 2].key > key) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i].key = key;
    h[i].weight = weight;
}

static Point pop(Point* h, int* size) {
    Point top = h[0], last = h[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int c = 2 * i + 1;
        if (c + 1 < *size && h[c + 1].key < h[c].key) c++;
        if (h[c].key >= last.key) break;
        h[i] = h[c];
        i = c;
    }
    h[i] = last;
    return top;
}

/* lo[i] and hi[i] limit x[i] - x[i-1] (index 0 is not used). Fill marks and return the cost. */
long long wick_plan(int n, const long long* t, const long long* w, const long long* lo, const long long* hi, long long* marks) {
    int cap = 45 * n + 10, nl = 0, nr = 0;
    Point* left = (Point*)malloc(cap * sizeof(Point));
    Point* right = (Point*)malloc(cap * sizeof(Point));
    long long* anchor = (long long*)malloc(n * sizeof(long long));
    long long sl = 0, sr = 0, cost = 0;
    for (int i = 0; i < n; i++) {
        if (i) { sl += lo[i]; sr += hi[i]; }
        push(left, &nl, -(t[i] - sl), w[i]);
        push(right, &nr, t[i] - sr, w[i]);
        while (1) {
            long long a = -left[0].key + sl, b = right[0].key + sr;
            if (a <= b) break;
            Point p = pop(left, &nl), q = pop(right, &nr);
            long long m = p.weight < q.weight ? p.weight : q.weight;
            cost += m * (a - b);
            if (p.weight > m) push(left, &nl, p.key, p.weight - m);
            if (q.weight > m) push(right, &nr, q.key, q.weight - m);
            push(left, &nl, -(b - sl), m);
            push(right, &nr, a - sr, m);
        }
        anchor[i] = -left[0].key + sl;
    }
    marks[n - 1] = anchor[n - 1];
    for (int i = n - 2; i >= 0; i--) {
        long long x = anchor[i], low = marks[i + 1] - hi[i + 1], high = marks[i + 1] - lo[i + 1];
        if (x < low) x = low;
        if (x > high) x = high;
        marks[i] = x;
    }
    free(left);
    free(right);
    free(anchor);
    return cost;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* a = (long long*)calloc(5 * (size_t)n, sizeof(long long));
    long long *t = a, *w = a + n, *lo = a + 2 * n, *hi = a + 3 * n, *marks = a + 4 * n;
    for (int i = 0; i < n; i++) {
        scanf("%lld %lld", &t[i], &w[i]);
        if (i) scanf("%lld %lld", &lo[i], &hi[i]);
    }
    printf("%lld\n", wick_plan(n, t, w, lo, hi, marks));
    for (int i = 0; i < n; i++) printf("%lld%c", marks[i], i + 1 < n ? ' ' : '\n');
    free(a);
    return 0;
}
