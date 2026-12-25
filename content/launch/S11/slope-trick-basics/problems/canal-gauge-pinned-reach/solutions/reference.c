#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

static int count_upto(const int* keys, int size, int x) {
    int low = 0, high = size;
    while (low < high) {
        int mid = (low + high) / 2;
        if (keys[mid] <= x) low = mid + 1;
        else high = mid;
    }
    return low;
}

static void change(long long* cnt, long long* tot, const int* keys, int size, int value, int sign) {
    for (int at = size - count_upto(keys, size, value) + 1; at <= size; at += at & -at) {
        cnt[at] += sign;
        tot[at] += (long long)sign * value;
    }
}

static void push(int* heap, int* used, int v) {
    int at = (*used)++;
    while (at > 0 && heap[(at - 1) / 2] < v) {
        heap[at] = heap[(at - 1) / 2];
        at = (at - 1) / 2;
    }
    heap[at] = v;
}

static int pop(int* heap, int* used) {
    int top = heap[0], last = heap[--*used], p = 0;
    while (2 * p + 1 < *used) {
        int c = 2 * p + 1;
        if (c + 1 < *used && heap[c + 1] > heap[c]) c++;
        if (heap[c] <= last) break;
        heap[p] = heap[c];
        p = c;
    }
    heap[p] = last;
    return top;
}

static void sweep(int n, const int* values, const int* head, const int* next, const int* xs, long long* out) {
    int* keys = (int*)malloc(n * sizeof(int));
    int* heap = (int*)malloc((n + 2) * sizeof(int));
    memcpy(keys, values, n * sizeof(int));
    qsort(keys, n, sizeof(int), by_value);
    int size = 0, used = 0;
    for (int i = 0; i < n; i++)
        if (size == 0 || keys[size - 1] != keys[i]) keys[size++] = keys[i];
    long long* cnt = (long long*)calloc(size + 1, sizeof(long long));
    long long* tot = (long long*)calloc(size + 1, sizeof(long long));
    long long best = 0;
    for (int i = 0; i < n; i++) {
        int v = values[i];
        for (int plan = head[i]; plan >= 0; plan = next[plan]) {
            int x = xs[plan];
            long long above = 0, weight = 0;
            for (int at = size - count_upto(keys, size, x); at > 0; at &= at - 1) {
                above += cnt[at];
                weight += tot[at];
            }
            out[plan] += best + weight - above * x;
        }
        push(heap, &used, v);
        change(cnt, tot, keys, size, v, 1);
        int top = pop(heap, &used);
        change(cnt, tot, keys, size, top, -1);
        best += top - v;
        if (i + 1 < n) {
            push(heap, &used, v);
            change(cnt, tot, keys, size, v, 1);
        }
    }
    free(keys);
    free(heap);
    free(cnt);
    free(tot);
}

void pinned_costs(int n, const int* h, int q, const int* ks, const int* xs, long long* out) {
    int* head = (int*)malloc(n * sizeof(int));
    int* head2 = (int*)malloc(n * sizeof(int));
    int* next = (int*)malloc(q * sizeof(int));
    int* next2 = (int*)malloc(q * sizeof(int));
    int* minus = (int*)malloc(q * sizeof(int));
    int* mirrored = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        head[i] = head2[i] = -1;
        mirrored[i] = -h[n - 1 - i];
    }
    for (int j = 0; j < q; j++) {
        int a = ks[j] - 1, b = n - ks[j];
        next[j] = head[a];
        head[a] = j;
        next2[j] = head2[b];
        head2[b] = j;
        minus[j] = -xs[j];
        out[j] = abs(h[a] - xs[j]);
    }
    sweep(n, h, head, next, xs, out);
    sweep(n, mirrored, head2, next2, minus, out);
    free(head);
    free(head2);
    free(next);
    free(next2);
    free(minus);
    free(mirrored);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    int* ks = (int*)malloc(q * sizeof(int));
    int* xs = (int*)malloc(q * sizeof(int));
    long long* out = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &ks[j], &xs[j]);
    pinned_costs(n, h, q, ks, xs, out);
    for (int j = 0; j < q; j++) printf("%lld\n", out[j]);
    return 0;
}
