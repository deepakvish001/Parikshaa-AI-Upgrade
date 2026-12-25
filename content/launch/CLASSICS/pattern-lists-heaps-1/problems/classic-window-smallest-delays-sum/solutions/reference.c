#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a min-heap of numbers; one number is a train: delay * 65536 + place */
typedef struct {
    long long* a;
    int size;
} Heap;

static void push(Heap* h, long long v) {
    int at = h->size++;
    while (at > 0 && h->a[(at - 1) / 2] > v) {
        h->a[at] = h->a[(at - 1) / 2];
        at = (at - 1) / 2;
    }
    h->a[at] = v;
}

static long long pop(Heap* h) {
    long long top = h->a[0], moving = h->a[--h->size];
    int at = 0;
    while (2 * at + 1 < h->size) {
        int child = 2 * at + 1;
        if (child + 1 < h->size && h->a[child + 1] < h->a[child]) child++;
        if (h->a[child] >= moving) break;
        h->a[at] = h->a[child];
        at = child;
    }
    h->a[at] = moving;
    return top;
}

/* Writes the sum of the x smallest delays of every stretch of m trains into answer. */
void smallest_sums(const int* delays, int n, int m, int x, long long* answer) {
    /* low keeps negated numbers, so its top is the largest train */
    Heap low = {(long long*)malloc(2 * n * sizeof(long long)), 0};
    Heap high = {(long long*)malloc(2 * n * sizeof(long long)), 0};
    char* chosen = (char*)calloc(n, 1);
    int count = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int left = i - m;  // viz: arrive
        if (left >= 0 && chosen[left]) {
            count--;
            total -= delays[left];
        }
        while (low.size > 0 && (-low.a[0]) % 65536 <= left) pop(&low);
        long long now = delays[i] * 65536LL + i;
        if (low.size > 0 && now < -low.a[0]) {
            push(&low, -now);
            chosen[i] = 1;
            count++;
            total += delays[i];
        } else {
            push(&high, now);
        }
        while (count > x) {
            while ((-low.a[0]) % 65536 <= left) pop(&low);
            long long t = -pop(&low);
            chosen[t % 65536] = 0;
            count--;
            total -= t / 65536;
            push(&high, t);
        }
        while (count < x && high.size > 0) {
            long long t = pop(&high);
            if (t % 65536 <= left) continue;
            push(&low, -t);
            chosen[t % 65536] = 1;
            count++;
            total += t / 65536;
        }
        if (i >= m - 1) answer[i - m + 1] = total;
    }
    free(low.a);
    free(high.a);
    free(chosen);
}

int main(void) {
    int n, m, x;
    if (scanf("%d %d %d", &n, &m, &x) != 3) return 0;
    int* delays = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &delays[i]);
    long long* answer = (long long*)malloc(n * sizeof(long long));
    smallest_sums(delays, n, m, x, answer);
    for (int i = 0; i + m <= n; i++) printf(i ? " %lld" : "%lld", answer[i]);
    printf("\n");
    free(delays);
    free(answer);
    return 0;
}
