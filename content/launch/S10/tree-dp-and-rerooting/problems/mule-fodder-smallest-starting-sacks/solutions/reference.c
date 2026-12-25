#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long want, change;
} Job;

static int by_want(const void* a, const void* b) {
    const Job* x = a;
    const Job* y = b;
    return x->want < y->want ? -1 : x->want > y->want;
}

static int by_left(const void* a, const void* b) {
    const Job* x = a;
    const Job* y = b;
    long long p = x->want + x->change, q = y->want + y->change;
    return p > q ? -1 : p < q;
}

/* Arrays are indexed 1..n; par and eat are used from 2. Return the smallest starting load. */
long long smallest_start(int n, const int* gift, const int* par, const int* eat) {
    int* first = calloc(n + 1, sizeof(int));
    int* next = calloc(n + 1, sizeof(int));
    Job* job = malloc((n + 1) * sizeof(Job));
    Job* a = malloc((n + 1) * sizeof(Job));
    Job* b = malloc((n + 1) * sizeof(Job));
    long long answer = 0;
    for (int v = n; v >= 2; v--) {
        next[v] = first[par[v]];
        first[par[v]] = v;
    }
    for (int v = n; v >= 1; v--) {
        long long cost = v > 1 ? eat[v] : 0;
        long long stock = gift[v] - cost;
        long long need = cost;
        int g = 0, l = 0;
        for (int c = first[v]; c; c = next[c]) {
            if (job[c].change >= 0) a[g++] = job[c];
            else b[l++] = job[c];
        }
        qsort(a, g, sizeof(Job), by_want);
        qsort(b, l, sizeof(Job), by_left);
        for (int i = 0; i < g + l; i++) {
            Job j = i < g ? a[i] : b[i - g];
            if (j.want - stock > need) need = j.want - stock;
            stock += j.change;
        }
        stock -= cost;
        if (-stock > need) need = -stock;
        job[v].want = need;
        job[v].change = stock;
        answer = need;
    }
    free(first); free(next); free(job); free(a); free(b);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* gift = calloc(n + 1, sizeof(int));
    int* par = calloc(n + 1, sizeof(int));
    int* eat = calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &gift[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &par[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &eat[i]);
    printf("%lld\n", smallest_start(n, gift, par, eat));
    free(gift); free(par); free(eat);
    return 0;
}
