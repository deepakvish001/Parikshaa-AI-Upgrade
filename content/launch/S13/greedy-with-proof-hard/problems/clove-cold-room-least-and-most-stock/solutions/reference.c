#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define NO_WAY (-4000000000000000000LL)

typedef struct {
    long long a, p, b, s, lo, hi, h;
} Day;

/* A heap of entries with the smallest key on top. */
typedef struct {
    long long* key;
    int* entry;
    int size;
} Heap;

static void push(Heap* t, long long key, int entry) {
    int i = ++t->size;
    while (i > 1 && t->key[i / 2] > key) {
        t->key[i] = t->key[i / 2];
        t->entry[i] = t->entry[i / 2];
        i /= 2;
    }
    t->key[i] = key;
    t->entry[i] = entry;
}

static void pop(Heap* t) {
    long long key = t->key[t->size];
    int entry = t->entry[t->size--], i = 1;
    while (2 * i <= t->size) {
        int child = 2 * i;
        if (child < t->size && t->key[child + 1] < t->key[child]) child++;
        if (t->key[child] >= key) break;
        t->key[i] = t->key[child];
        t->entry[i] = t->entry[child];
        i = child;
    }
    t->key[i] = key;
    t->entry[i] = entry;
}

/* Return the largest profit, or NO_WAY if it is impossible. */
long long best_profit(int n, const Day* days) {
    long long low = 0, high = 0; /* the stock can be low..high */
    long long profit = 0;        /* the best profit when the stock is low */
    long long fee = 0;           /* every step in the heaps still has to be lowered by this */
    long long* left = (long long*)calloc(2 * n + 2, sizeof(long long)); /* equal steps of an entry */
    Heap large, small; /* large holds the steps with the sign turned */
    large.key = (long long*)calloc(2 * n + 2, sizeof(long long));
    small.key = (long long*)calloc(2 * n + 2, sizeof(long long));
    large.entry = (int*)calloc(2 * n + 2, sizeof(int));
    small.entry = (int*)calloc(2 * n + 2, sizeof(int));
    large.size = small.size = 0;
    int possible = 1;
    for (int i = 0; i < n && possible; i++) {
        const Day* d = &days[i];
        left[2 * i] = d->b;
        push(&large, d->s - fee, 2 * i);
        push(&small, fee - d->s, 2 * i);
        low -= d->b;
        profit += d->b * d->s;
        left[2 * i + 1] = d->a;
        push(&large, d->p - fee, 2 * i + 1);
        push(&small, fee - d->p, 2 * i + 1);
        high += d->a;
        if (high < d->lo || low > d->hi) {
            possible = 0;
            break;
        }
        while (low < d->lo) {
            int x = large.entry[1];
            long long many = left[x] < d->lo - low ? left[x] : d->lo - low;
            left[x] -= many;
            low += many;
            profit -= many * (large.key[1] + fee);
            if (left[x] == 0) pop(&large);
        }
        while (high > d->hi) {
            int x = small.entry[1];
            long long many = left[x] < high - d->hi ? left[x] : high - d->hi;
            left[x] -= many;
            high -= many;
            if (left[x] == 0) pop(&small);
        }
        fee += d->h;
        profit -= low * d->h;
    }
    free(left);
    free(large.key);
    free(small.key);
    free(large.entry);
    free(small.entry);
    return possible ? profit : NO_WAY;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Day* days = (Day*)malloc(n * sizeof(Day));
    for (int i = 0; i < n; i++) {
        Day* d = &days[i];
        scanf("%lld %lld %lld %lld %lld %lld %lld", &d->a, &d->p, &d->b, &d->s, &d->lo, &d->hi, &d->h);
    }
    long long answer = best_profit(n, days);
    if (answer == NO_WAY) printf("IMPOSSIBLE\n");
    else printf("%lld\n", answer);
    free(days);
    return 0;
}
