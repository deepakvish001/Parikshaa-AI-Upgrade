#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long t; int id; } Slot;

static int earlier(Slot x, Slot y) { return x.t < y.t || (x.t == y.t && x.id < y.id); }

static void heap_push(Slot* h, int* len, Slot v) {
    int i = (*len)++;
    while (i > 0 && earlier(v, h[(i - 1) / 2])) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i] = v;
}

static Slot heap_pop(Slot* h, int* len) {
    Slot top = h[0], last = h[--(*len)];
    int i = 0;
    while (2 * i + 1 < *len) {
        int child = 2 * i + 1;
        if (child + 1 < *len && earlier(h[child + 1], h[child])) child++;
        if (!earlier(h[child], last)) break;
        h[i] = h[child];
        i = child;
    }
    if (*len > 0) h[i] = last;
    return top;
}

/* Writes the court of each group into result (0 = goes home). */
void assign_courts(int n, int k, long long c, const long long* a, const long long* d, const long long* p, int* result) {
    /* TODO: your code here */
    for (int i = 0; i < n; i++) result[i] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
