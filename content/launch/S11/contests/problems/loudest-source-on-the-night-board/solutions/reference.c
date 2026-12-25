#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long m, b; int i; } Src;
static int by_growth(const void* x, const void* y) {
    const Src* a = x; const Src* c = y;
    if (a->m != c->m) return a->m < c->m ? -1 : 1;
    if (a->b != c->b) return a->b > c->b ? -1 : 1;
    return a->i - c->i;
}

/* Writes the entries into who[] and since[] and returns how many there are. */
int night_board(int n, long long T, const long long* b, const long long* m, int* who, long long* since) {
    Src* order = malloc(n * sizeof(Src));
    for (int i = 0; i < n; i++) {
        order[i].m = m[i + 1];
        order[i].b = b[i + 1];
        order[i].i = i + 1;
    }
    qsort(order, n, sizeof(Src), by_growth);
    int top = 0;
    for (int k = 0; k < n; k++) {
        if (k > 0 && order[k].m == order[k - 1].m) continue;
        int i = order[k].i;
        long long start = 0;
        while (top > 0) {
            int j = who[top - 1];
            long long need = b[j] - b[i] + (i > j ? 1 : 0), d = m[i] - m[j];
            long long first = need > 0 ? (need + d - 1) / d : 0;
            if (first > since[top - 1]) {
                start = first;
                break;
            }
            top--;
        }
        if (start <= T) {
            who[top] = i;
            since[top] = start;
            top++;
        }
    }
    free(order);
    return top;
}

int main(void) {
    int n;
    long long T;
    if (scanf("%d %lld", &n, &T) != 2) return 0;
    long long* b = malloc((n + 1) * sizeof(long long));
    long long* m = malloc((n + 1) * sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%lld %lld", &b[i], &m[i]);
    int* who = malloc(n * sizeof(int));
    long long* since = malloc(n * sizeof(long long));
    int k = night_board(n, T, b, m, who, since);
    printf("%d\n", k);
    for (int i = 0; i < k; i++) printf("%d %lld\n", who[i], since[i]);
    return 0;
}
