#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void heap_push(long long* heap, int* size, long long x) {
    int i = (*size)++;
    while (i > 0 && heap[(i - 1) / 2] > x) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = x;
}

static long long heap_pop(long long* heap, int* size) {
    long long top = heap[0], x = heap[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int j = 2 * i + 1;
        if (j + 1 < *size && heap[j + 1] < heap[j]) j++;
        if (heap[j] >= x) break;
        heap[i] = heap[j];
        i = j;
    }
    heap[i] = x;
    return top;
}

static int bigger_first(const void* p, const void* q) {
    long long x = *(const long long*)p, y = *(const long long*)q;
    return (x < y) - (x > y);
}

/* What the total gain loses each time one segment is given up, at height h. Returns the new number of gains. */
static int level_losses(int n, const int* a, const int* w, int h, long long* gains, int found) {
    long long* run = (long long*)malloc(n * sizeof(long long));
    int m = 0;
    for (int i = 0; i < n; i++) {
        long long v = a[i] >= h ? w[i] : -w[i];
        if (m > 0 && (run[m - 1] > 0) == (v > 0)) run[m - 1] += v;
        else if (m > 0 || v > 0) run[m++] = v;
    }
    if (run[m - 1] < 0) m--;
    int* before = (int*)malloc(m * sizeof(int));
    int* after = (int*)malloc(m * sizeof(int));
    char* alive = (char*)malloc(m);
    long long* heap = (long long*)malloc(2 * m * sizeof(long long));
    int size = 0;
    for (int i = 0; i < m; i++) {
        before[i] = i - 1;
        after[i] = i + 1;
        alive[i] = 1;
        heap_push(heap, &size, llabs(run[i]) * m + i);
    }
    int left = (m + 1) / 2;
    while (left > 0) {
        long long code = heap_pop(heap, &size);
        int i = (int)(code % m);
        if (!alive[i] || llabs(run[i]) != code / m) continue;
        gains[found++] = code / m;
        left--;
        int x = before[i], y = after[i];
        if (x < 0 || y >= m) {
            /* an end run: it goes away together with the gap next to it */
            alive[i] = 0;
            if (y < m) {
                alive[y] = 0;
                before[after[y]] = -1;
            } else if (x >= 0) {
                alive[x] = 0;
                after[before[x]] = m;
            }
            continue;
        }
        run[i] += run[x] + run[y];
        alive[x] = alive[y] = 0;
        before[i] = before[x];
        after[i] = after[y];
        if (before[i] >= 0) after[before[i]] = i;
        if (after[i] < m) before[after[i]] = i;
        heap_push(heap, &size, llabs(run[i]) * m + i);
    }
    free(run);
    free(before);
    free(after);
    free(alive);
    free(heap);
    return found;
}

/* Write the least loss for every number in trips into answer. */
void least_losses(int n, const int* a, const int* w, int q, const int* trips, long long* answer) {
    int top = 0, found = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] > top) top = a[i];
        total += (long long)a[i] * w[i];
    }
    long long* gains = (long long*)malloc(((n + 1) / 2 * top + 1) * sizeof(long long));
    for (int h = 1; h <= top; h++) found = level_losses(n, a, w, h, gains, found);
    qsort(gains, found, sizeof(long long), bigger_first);
    long long* loss = (long long*)malloc((found + 1) * sizeof(long long));
    loss[0] = total;
    for (int i = 0; i < found; i++) loss[i + 1] = loss[i] - gains[i];
    for (int j = 0; j < q; j++) answer[j] = loss[trips[j] < found ? trips[j] : found];
    free(gains);
    free(loss);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    int* trips = (int*)malloc(q * sizeof(int));
    long long* answer = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    for (int j = 0; j < q; j++) scanf("%d", &trips[j]);
    least_losses(n, a, w, q, trips, answer);
    for (int j = 0; j < q; j++) printf("%lld\n", answer[j]);
    free(a);
    free(w);
    free(trips);
    free(answer);
    return 0;
}
