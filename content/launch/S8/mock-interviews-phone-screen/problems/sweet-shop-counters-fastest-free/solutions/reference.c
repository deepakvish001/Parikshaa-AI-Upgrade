#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* speed[j] is for counter j (from 0 here). Returns the last finish and writes the busiest counter from 1. */
typedef struct {
    long long key;
    int id;
} Node;

static int before_node(Node a, Node b) {
    return a.key < b.key || (a.key == b.key && a.id < b.id);
}

static void push(Node* heap, int* size, long long key, int id) {
    Node x = {key, id};
    int i = (*size)++;
    while (i > 0 && before_node(x, heap[(i - 1) / 2])) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = x;
}

static int pop(Node* heap, int* size) {
    int id = heap[0].id;
    Node x = heap[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int child = 2 * i + 1;
        if (child + 1 < *size && before_node(heap[child + 1], heap[child])) child++;
        if (!before_node(heap[child], x)) break;
        heap[i] = heap[child];
        i = child;
    }
    heap[i] = x;
    return id;
}
long long billing_day(int c, int n, const int* speed, const int* arrive, const int* items, int* counter) {
    Node* idle = (Node*)malloc(c * sizeof(Node));
    Node* busy = (Node*)malloc(c * sizeof(Node));
    int* served = (int*)calloc(c, sizeof(int));
    int idle_size = 0, busy_size = 0;
    for (int j = 0; j < c; j++) push(idle, &idle_size, speed[j], j);
    long long now = 0, last = 0;
    for (int i = 0; i < n; i++) {
        if (arrive[i] > now) now = arrive[i];
        if (idle_size == 0 && busy[0].key > now) now = busy[0].key;
        while (busy_size > 0 && busy[0].key <= now) {
            int j = pop(busy, &busy_size);
            push(idle, &idle_size, speed[j], j);
        }
        int j = pop(idle, &idle_size);
        long long end = now + (long long)items[i] * speed[j];
        push(busy, &busy_size, end, j);
        served[j]++;
        if (end > last) last = end;
    }
    int best = 0;
    for (int j = 1; j < c; j++)
        if (served[j] > served[best]) best = j;
    *counter = best + 1;
    free(idle);
    free(busy);
    free(served);
    return last;
}

int main(void) {
    int c, n;
    if (scanf("%d %d", &c, &n) != 2) return 0;
    int* speed = (int*)malloc(c * sizeof(int));
    int* arrive = (int*)malloc(n * sizeof(int));
    int* items = (int*)malloc(n * sizeof(int));
    for (int j = 0; j < c; j++) scanf("%d", &speed[j]);
    for (int i = 0; i < n; i++) scanf("%d %d", &arrive[i], &items[i]);
    int counter;
    long long last = billing_day(c, n, speed, arrive, items, &counter);
    printf("%lld %d\n", last, counter);
    free(speed);
    free(arrive);
    free(items);
    return 0;
}
