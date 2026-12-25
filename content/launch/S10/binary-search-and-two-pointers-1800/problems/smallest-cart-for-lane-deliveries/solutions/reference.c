#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long value; int cut, top; } Item;
static Item heap[20005];
static int heap_size;
static long long best[20005];
static int big[20005];
static char gone[20005];

static void push_item(Item x) {
    int i = heap_size++;
    while (i && heap[(i - 1) / 2].value > x.value) { heap[i] = heap[(i - 1) / 2]; i = (i - 1) / 2; }
    heap[i] = x;
}

static void pop_item(void) {
    Item last = heap[--heap_size];
    int i = 0;
    while (2 * i + 1 < heap_size) {
        int c = 2 * i + 1;
        if (c + 1 < heap_size && heap[c + 1].value < heap[c].value) c++;
        if (heap[c].value >= last.value) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = last;
}

static long long least_time(int n, long long C, const int* w, const int* p) {
    int front = 0, back = 0, low = 0;
    long long load = 0;
    heap_size = 0;
    memset(gone, 0, n);
    best[0] = 0;
    for (int i = 0; i < n; i++) {
        while (back > front && p[big[back - 1]] <= p[i]) gone[big[--back]] = 1;
        if (back > front) {
            Item x = {best[big[back - 1] + 1] + 2LL * p[i], big[back - 1], i};
            push_item(x);
        }
        big[back++] = i;
        load += w[i];
        while (load > C) load -= w[low++];
        while (big[front] < low) front++;
        long long value = best[low] + 2LL * p[big[front]];
        while (heap_size) {
            if (heap[0].cut < low || gone[heap[0].top]) pop_item();
            else {
                if (heap[0].value < value) value = heap[0].value;
                break;
            }
        }
        best[i + 1] = value;
    }
    return best[n];
}

long long smallest_cart(int n, long long T, const int* w, const int* p) {
    long long low = 0, high = 0, farthest = 0;
    for (int i = 0; i < n; i++) {
        if (w[i] > low) low = w[i];
        high += w[i];
        if (p[i] > farthest) farthest = p[i];
    }
    if (2 * farthest > T) return -1;
    while (low < high) {
        long long mid = low + (high - low) / 2;
        if (least_time(n, mid, w, p) <= T) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main(void) {
    int n;
    long long T;
    if (scanf("%d %lld", &n, &T) != 2) return 0;
    static int w[20005], p[20005];
    for (int i = 0; i < n; i++) scanf("%d %d", &w[i], &p[i]);
    printf("%lld\n", smallest_cart(n, T, w, p));
    return 0;
}
