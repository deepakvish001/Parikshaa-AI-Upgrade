#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int* starts;
static int by_start(const void* x, const void* y) {
    int a = starts[*(const int*)x], b = starts[*(const int*)y];
    return (a > b) - (a < b);
}
static void offer(int length, int booking, int* best, int* who) {
    if (length > *best || (length == *best && booking < *who)) {
        *best = length;
        *who = booking;
    }
}

/* s[i] and e[i] are the times of booking i + 1. Returns the length and writes the booking number. */
int best_cancel(int n, int T, const int* s, const int* e, int* booking) {
    int* order = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) order[i] = i;
    starts = s;
    qsort(order, n, sizeof(int), by_start);
    int best = 0, who = 1;
    int top = 0, second = 0, owner = -1;
    for (int k = 0; k < n; k++) {
        int i = order[k];
        int after = k + 1 < n ? s[order[k + 1]] : T;
        offer(after - top, i + 1, &best, &who);
        offer(s[i] - top, 1, &best, &who);
        if (owner >= 0) offer(s[i] - second, owner + 1, &best, &who);
        if (e[i] > top) {
            second = top;
            top = e[i];
            owner = i;
        } else if (e[i] > second) {
            second = e[i];
        }
    }
    offer(T - top, 1, &best, &who);
    offer(T - second, owner + 1, &best, &who);
    free(order);
    *booking = who;
    return best;
}

int main(void) {
    int n, T;
    if (scanf("%d %d", &n, &T) != 2) return 0;
    int* s = (int*)malloc(n * sizeof(int));
    int* e = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &s[i], &e[i]);
    int booking;
    int length = best_cancel(n, T, s, e, &booking);
    printf("%d %d\n", length, booking);
    free(s);
    free(e);
    return 0;
}
