#include <stdio.h>
#include <stdlib.h>

/* A max-heap of weights in heap[0..size-1]: heap[0] is the heaviest bag. */
static long long* heap;
static int size = 0;

static void push(long long v) {
    int i = size++;
    heap[i] = v;
    while (i > 0 && heap[(i - 1) / 2] < heap[i]) {
        long long t = heap[i];
        heap[i] = heap[(i - 1) / 2];
        heap[(i - 1) / 2] = t;
        i = (i - 1) / 2;
    }
}

static long long pop(void) {
    long long top = heap[0];
    heap[0] = heap[--size];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, big = i;
        if (l < size && heap[l] > heap[big]) big = l;
        if (r < size && heap[r] > heap[big]) big = r;
        if (big == i) break;
        long long t = heap[i];
        heap[i] = heap[big];
        heap[big] = t;
        i = big;
    }
    return top;
}

void mill_bags(const long long* w, int n, int* rounds, long long* last) {
    heap = malloc(sizeof(long long) * (n + 1));
    size = 0;
    for (int i = 0; i < n; i++) push(w[i]);
    *rounds = 0;
    while (size >= 2) {
        long long x = pop();
        long long y = pop();
        (*rounds)++;
        if (x != y) push(x - y);
    }
    *last = size ? heap[0] : 0;
    free(heap);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* w = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    int rounds;
    long long last;
    mill_bags(w, n, &rounds, &last);
    printf("%d %lld\n", rounds, last);
    free(w);
    return 0;
}
