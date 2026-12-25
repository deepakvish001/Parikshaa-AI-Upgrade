#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int d, a, b, c; } Job;
typedef struct { int price, room; } Item;
static int by_deadline(const void* x, const void* y) {
    return ((const Job*)x)->d - ((const Job*)y)->d;
}
static void push(Item* h, int* size, Item item) {
    int i = (*size)++;
    while (i > 0 && h[(i - 1) / 2].price > item.price) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i] = item;
}
static void pop(Item* h, int* size) {
    Item item = h[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int k = 2 * i + 1;
        if (k + 1 < *size && h[k + 1].price < h[k].price) k++;
        if (h[k].price >= item.price) break;
        h[i] = h[k];
        i = k;
    }
    h[i] = item;
}
long long min_payment(int n, int E, int e, const int* a, const int* b, const int* d, const int* c) {
    Job* jobs = (Job*)malloc(n * sizeof(Job));
    Item* heap = (Item*)malloc(n * sizeof(Item));
    int size = 0;
    for (int i = 0; i < n; i++) {
        jobs[i].a = a[i];
        jobs[i].b = b[i];
        jobs[i].c = c[i];
        jobs[i].d = d[i];
    }
    qsort(jobs, n, sizeof(Job), by_deadline);
    long long time = 0, cost = 0, early = 0;
    for (int i = 0; i < n; i++) {
        time += jobs[i].a;
        if (jobs[i].a > jobs[i].b) {
            Item item = {jobs[i].c, jobs[i].a - jobs[i].b};
            push(heap, &size, item);
        }
        while (time > jobs[i].d) {
            if (early < E && (size == 0 || (early + 1) * e < heap[0].price)) {
                long long count = E - early < time - jobs[i].d ? E - early : time - jobs[i].d;
                if (size && count > heap[0].price / e - early) count = heap[0].price / e - early;
                cost += e * count * (2 * early + count + 1) / 2;
                early += count;
                time -= count;
                continue;
            }
            if (size == 0) {
                cost = -1;
                i = n;
                break;
            }
            long long over = time - jobs[i].d;
            int take = heap[0].room < over ? heap[0].room : (int)over;
            time -= take;
            cost += (long long)take * heap[0].price;
            heap[0].room -= take;
            if (heap[0].room == 0) pop(heap, &size);
        }
    }
    free(jobs);
    free(heap);
    return cost;
}

int main(void) {
    int n, E, e;
    if (scanf("%d %d %d", &n, &E, &e) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    int* d = (int*)malloc(n * sizeof(int));
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d %d", &a[i], &b[i], &d[i], &c[i]);
    printf("%lld\n", min_payment(n, E, e, a, b, d, c));
    free(a); free(b); free(d); free(c);
    return 0;
}
