#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int better(const int* head, const int* prio, int a, int b) {
    int x = prio[head[a]], y = prio[head[b]];
    return x != y ? x > y : a < b;
}
static void push(int* heap, int* size, int v, const int* head, const int* prio) {
    int i = (*size)++;
    while (i > 0 && better(head, prio, v, heap[(i - 1) / 2])) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = v;
}
static int pop(int* heap, int* size, const int* head, const int* prio) {
    int top = heap[0], v = heap[--(*size)], i = 0;
    while (2 * i + 1 < *size) {
        int child = 2 * i + 1;
        if (child + 1 < *size && better(head, prio, heap[child + 1], heap[child])) child++;
        if (!better(head, prio, heap[child], v)) break;
        heap[i] = heap[child];
        i = child;
    }
    heap[i] = v;
    return top;
}
/* Chute i holds prio[start[i] .. start[i+1]-1], front first. Fill order; return the last minute. */
long long loading_order(int q, int c, const int* start, const int* prio, int* order) {
    int* heap = (int*)malloc(sizeof(int) * q);
    int* head = (int*)malloc(sizeof(int) * q);
    int total = start[q];
    int* who = (int*)malloc(sizeof(int) * total);
    long long* when = (long long*)malloc(sizeof(long long) * total);
    int size = 0, first = 0, last = 0, count = 0;
    long long minute = 0;
    for (int i = 0; i < q; i++) {
        head[i] = start[i];
        if (start[i] < start[i + 1]) push(heap, &size, i, head, prio);
    }
    while (size > 0 || first < last) {
        minute++;
        if (size == 0 && when[first] > minute) minute = when[first];
        while (first < last && when[first] <= minute) push(heap, &size, who[first++], head, prio);
        int i = pop(heap, &size, head, prio);
        order[count++] = i + 1;
        head[i]++;
        if (head[i] < start[i + 1]) {
            who[last] = i;
            when[last++] = minute + c + 1;
        }
    }
    free(heap);
    free(head);
    free(who);
    free(when);
    return minute;
}

int main(void) {
    int q, c;
    if (scanf("%d %d", &q, &c) != 2) return 0;
    int* start = (int*)calloc(q + 1, sizeof(int));
    int* prio = (int*)malloc(sizeof(int) * 50001);
    for (int i = 0; i < q; i++) {
        int s;
        scanf("%d", &s);
        start[i + 1] = start[i] + s;
        for (int j = start[i]; j < start[i + 1]; j++) scanf("%d", &prio[j]);
    }
    int* order = (int*)malloc(sizeof(int) * (start[q] + 1));
    long long minute = loading_order(q, c, start, prio, order);
    printf("%lld\n", minute);
    for (int i = 0; i < start[q]; i++) printf(i ? " %d" : "%d", order[i]);
    printf("\n");
    return 0;
}
