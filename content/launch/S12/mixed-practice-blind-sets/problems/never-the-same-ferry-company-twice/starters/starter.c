#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long time;
    int island, company;
} Arrival;

static void push_arrival(Arrival* heap, int* size, Arrival item) {
    int i = (*size)++;
    while (i > 0 && heap[(i - 1) / 2].time > item.time) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = item;
}

static Arrival pop_arrival(Arrival* heap, int* size) {
    Arrival top = heap[0], last = heap[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int child = 2 * i + 1;
        if (child + 1 < *size && heap[child + 1].time < heap[child].time) child++;
        if (heap[child].time >= last.time) break;
        heap[i] = heap[child];
        i = child;
    }
    heap[i] = last;
    return top;
}

/* route j is u[j] v[j] c[j] w[j]. Writes the times for islands 2..n into out[0..n-2]. */
void quickest(int n, int m, const int* u, const int* v, const int* c, const int* w, long long* out) {
    /* TODO: your code here */
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
