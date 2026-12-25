#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long area;
    int stone;
} Entry;

static int smaller(Entry a, Entry b) {
    return a.area < b.area || (a.area == b.area && a.stone < b.stone);
}

static void push(Entry* heap, int* size, Entry e) {
    int i = (*size)++;
    while (i > 0 && smaller(e, heap[(i - 1) / 2])) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = e;
}

static Entry pop(Entry* heap, int* size) {
    Entry top = heap[0], e = heap[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int child = 2 * i + 1;
        if (child + 1 < *size && smaller(heap[child + 1], heap[child])) child++;
        if (!smaller(heap[child], e)) break;
        heap[i] = heap[child];
        i = child;
    }
    heap[i] = e;
    return top;
}

static long long ear(const long long* x, const long long* y, int a, int b, int c) {
    return llabs((x[b] - x[a]) * (y[c] - y[a]) - (y[b] - y[a]) * (x[c] - x[a]));
}

static long long common(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return llabs(a);
}

/* Stone i + 1 is at (x[i], y[i]). Writes the last stone removed and the saplings. */
void trim_plot(int k, int n, const long long* x, const long long* y, long long* last, long long* saplings) {
    int* before = (int*)malloc(n * sizeof(int));
    int* after = (int*)malloc(n * sizeof(int));
    char* gone = (char*)calloc(n, 1);
    long long* area = (long long*)malloc(n * sizeof(long long));
    Entry* heap = (Entry*)malloc(3 * (size_t)n * sizeof(Entry));
    int size = 0;
    for (int i = 0; i < n; i++) {
        before[i] = (i + n - 1) % n;
        after[i] = (i + 1) % n;
    }
    for (int i = 0; i < n; i++) {
        area[i] = ear(x, y, before[i], i, after[i]);
        Entry e = {area[i], i};
        push(heap, &size, e);
    }
    *last = 0;
    for (int done = 0; done < k;) {
        Entry top = pop(heap, &size);
        int i = top.stone;
        if (gone[i] || top.area != area[i]) continue;
        gone[i] = 1;
        *last = i + 1;
        done++;
        int a = before[i], c = after[i];
        after[a] = c;
        before[c] = a;
        int both[2] = {a, c};
        for (int t = 0; t < 2; t++) {
            int j = both[t];
            area[j] = ear(x, y, before[j], j, after[j]);
            Entry e = {area[j], j};
            push(heap, &size, e);
        }
    }
    long long twice = 0, edge = 0;
    for (int i = 0; i < n; i++) {
        if (gone[i]) continue;
        int j = after[i];
        twice += x[i] * y[j] - y[i] * x[j];
        edge += common(x[j] - x[i], y[j] - y[i]);
    }
    *saplings = (llabs(twice) - edge) / 2 + 1;
    free(before);
    free(after);
    free(gone);
    free(area);
    free(heap);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    long long last, saplings;
    trim_plot(k, n, x, y, &last, &saplings);
    printf("%lld %lld\n", last, saplings);
    free(x);
    free(y);
    return 0;
}
