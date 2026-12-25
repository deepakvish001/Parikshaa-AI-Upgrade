#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long fee, rate; int id; } Card;

static int by_rate(const void* a, const void* b) {
    const Card* x = a;
    const Card* y = b;
    if (x->rate != y->rate) return x->rate > y->rate ? -1 : 1;
    if (x->fee != y->fee) return x->fee < y->fee ? -1 : 1;
    return x->id - y->id;
}

/* fee and rate are for tractors 0..n-1. Write the counts into won. */
void hours_won(int n, long long hours, const long long* fee, const long long* rate, long long* won) {
    Card* c = malloc(n * sizeof(Card));
    int* st = malloc(n * sizeof(int));
    long long* start = malloc(n * sizeof(long long));
    int top = 0;
    for (int i = 0; i < n; i++) {
        c[i].fee = fee[i];
        c[i].rate = rate[i];
        c[i].id = i;
        won[i] = 0;
    }
    qsort(c, n, sizeof(Card), by_rate);
    for (int i = 0; i < n; i++) {
        if (top > 0 && c[st[top - 1]].rate == c[i].rate) continue;
        long long first = 1;
        while (top > 0) {
            int j = st[top - 1];
            long long up = c[i].fee - c[j].fee, run = c[j].rate - c[i].rate;
            first = up / run + (up % run > 0 ? 1 : 0);
            if (first > start[top - 1]) break;
            top--;
        }
        if (top == 0) first = 1;
        if (first <= hours) {
            st[top] = i;
            start[top++] = first;
        }
    }
    for (int k = 0; k < top; k++) {
        long long end = k + 1 < top ? start[k + 1] : hours + 1;
        won[c[st[k]].id] = end - start[k];
    }
    free(c);
    free(st);
    free(start);
}

int main(void) {
    int n;
    long long hours;
    if (scanf("%d %lld", &n, &hours) != 2) return 0;
    long long* fee = malloc(n * sizeof(long long));
    long long* rate = malloc(n * sizeof(long long));
    long long* won = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &fee[i], &rate[i]);
    hours_won(n, hours, fee, rate, won);
    for (int i = 0; i < n; i++) printf("%lld%c", won[i], i + 1 < n ? ' ' : '\n');
    free(fee);
    free(rate);
    free(won);
    return 0;
}
