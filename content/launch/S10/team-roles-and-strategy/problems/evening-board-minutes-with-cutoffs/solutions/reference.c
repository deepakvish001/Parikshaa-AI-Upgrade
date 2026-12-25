#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int heap[40005], size_of_heap;
static void heap_push(int value) {
    int at = ++size_of_heap;
    while (at > 1 && heap[at / 2] < value) {
        heap[at] = heap[at / 2];
        at /= 2;
    }
    heap[at] = value;
}

static int heap_pop(void) {
    int top = heap[1];
    int last = heap[size_of_heap--];
    int at = 1;
    while (2 * at <= size_of_heap) {
        int child = 2 * at;
        if (child < size_of_heap && heap[child + 1] > heap[child]) child++;
        if (heap[child] <= last) break;
        heap[at] = heap[child];
        at = child;
    }
    heap[at] = last;
    return top;
}

static int by_cut_down(const void* x, const void* y) {
    const int* a = x;
    const int* b = y;
    return (a[0] < b[0]) - (a[0] > b[0]);
}

/* d[i], c[i]: minutes and cut-off of lot i+1. Returns the smallest sum of finishing minutes, or -1. */
long long least_board(int n, const int* d, const int* c) {
    int (*lots)[2] = malloc(n * sizeof(*lots));
    long long clock = 0, answer = 0;
    for (int i = 0; i < n; i++) {
        lots[i][0] = c[i];
        lots[i][1] = d[i];
        clock += d[i];
    }
    qsort(lots, n, sizeof(*lots), by_cut_down);
    size_of_heap = 0;
    int at = 0;
    for (int place = 0; place < n; place++) {
        while (at < n && lots[at][0] >= clock) heap_push(lots[at++][1]);
        if (size_of_heap == 0) {
            free(lots);
            return -1;
        }
        int longest = heap_pop();
        answer += clock;
        clock -= longest;
    }
    free(lots);
    return answer;
}

int main(void) {
    static int d[40005], c[40005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%lld\n", least_board(n, d, c));
    return 0;
}
