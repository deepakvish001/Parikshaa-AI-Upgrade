#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

typedef struct {
    int v, w;
} Event;

static int by_value(const void* x, const void* y) {
    int a = ((const Event*)x)->v, b = ((const Event*)y)->v;
    return (a > b) - (a < b);
}

/* size[i] is the number of sectors of wheel i; values holds all the wheels one after another. */
int biggest_prize(int n, const int* size, int top, const int* values) {
    Event* events = (Event*)malloc(top * sizeof(Event));
    int k = 0;
    for (int w = 0; w < n; w++)
        for (int i = 0; i < size[w]; i++, k++) {
            events[k].v = values[k];
            events[k].w = w;
        }
    qsort(events, top, sizeof(Event), by_value);
    long long* inv = (long long*)malloc((top + 1) * sizeof(long long));
    inv[1] = 1;
    for (int i = 2; i <= top; i++) inv[i] = (M - M / i) * inv[M % i] % M;
    int* seen = (int*)calloc(n, sizeof(int));
    int empty = n;
    long long product = 1, before = 0, answer = 0;
    for (int e = 0; e < top; e++) {
        int v = events[e].v, w = events[e].w;
        if (seen[w] == 0) {
            empty--;
            product = product * inv[size[w]] % M;
        } else {
            product = product * (seen[w] + 1) % M * inv[seen[w]] % M;
        }
        seen[w]++;
        long long chance = empty == 0 ? product : 0;
        answer = (answer + v * ((chance - before + M) % M)) % M;
        before = chance;
    }
    free(events);
    free(inv);
    free(seen);
    return (int)answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* size = (int*)malloc(n * sizeof(int));
    int* values = (int*)malloc(60000 * sizeof(int));
    int top = 0;
    for (int w = 0; w < n; w++) {
        scanf("%d", &size[w]);
        for (int i = 0; i < size[w]; i++) scanf("%d", &values[top++]);
    }
    printf("%d\n", biggest_prize(n, size, top, values));
    return 0;
}
