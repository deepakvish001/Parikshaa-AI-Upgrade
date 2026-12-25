#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int u, v, c, s;
} Pipe;

static int by_kind_and_price(const void* x, const void* y) {
    const Pipe *p = (const Pipe*)x, *q = (const Pipe*)y;
    if (p->s != q->s) return p->s - q->s;
    return p->c - q->c;
}

static int by_value(const void* x, const void* y) {
    long long p = *(const long long*)x, q = *(const long long*)y;
    return p < q ? -1 : p > q;
}

/* up[v]: the next plot on the way to the root, 0 for a root; price[v]: the pipe to it, -1 for steel */
static void make_root(int* up, long long* price, int v) {
    int before = 0;
    long long cost = 0;
    while (v) {
        int after = up[v];
        long long old = price[v];
        up[v] = before;
        price[v] = cost;
        before = v;
        cost = old;
        v = after;
    }
}

static int top(int* group, int x) {
    while (group[x] != x) {
        group[x] = group[group[x]];
        x = group[x];
    }
    return x;
}

/* Plots are 1-based, s = 1 is steel. Writes the n answers; the order of pipes may change. */
void least_costs(int n, int m, Pipe* pipes, long long* answers) {
    const long long MISSING = 1000000000000LL; /* the price of a plastic pipe that does not exist */
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* group = (int*)malloc((n + 1) * sizeof(int));
    long long* price = (long long*)calloc(n + 1, sizeof(long long));
    long long* changes = (long long*)malloc(n * sizeof(long long));
    long long total = MISSING * (n - 1);
    int size = 0, i = 0;
    qsort(pipes, m, sizeof(Pipe), by_kind_and_price);
    for (int v = 0; v <= n; v++) group[v] = v;
    for (; i < m && pipes[i].s == 0; i++) {
        Pipe p = pipes[i];
        int a = top(group, p.u), b = top(group, p.v);
        if (a == b) continue;
        group[a] = b;
        make_root(up, price, p.u);
        up[p.u] = p.v;
        price[p.u] = p.c;
        total += p.c - MISSING;
    }
    for (int v = 0; v <= n; v++) group[v] = v;
    for (; i < m; i++) {
        Pipe p = pipes[i];
        int a = top(group, p.u), b = top(group, p.v);
        if (a == b) continue;
        group[a] = b;
        make_root(up, price, p.u);
        int x = p.v, worst = p.v;
        while (up[x]) {
            if (price[x] > price[worst]) worst = x;
            x = up[x];
        }
        long long saved = MISSING;
        if (x == p.u) {
            saved = price[worst];
            up[worst] = 0;
            price[worst] = 0;
        }
        make_root(up, price, p.v);
        up[p.v] = p.u;
        price[p.v] = -1;
        changes[size++] = p.c - saved;
    }
    qsort(changes, size, sizeof(long long), by_value);
    for (int k = 0; k < n; k++) answers[k] = -1;
    for (int k = 0; k <= size; k++) {
        if (k) total += changes[k - 1];
        if (total < MISSING / 2) answers[k] = total;
    }
    free(up);
    free(group);
    free(price);
    free(changes);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    Pipe* pipes = (Pipe*)malloc((m + 1) * sizeof(Pipe));
    long long* answers = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < m; i++) scanf("%d %d %d %d", &pipes[i].u, &pipes[i].v, &pipes[i].c, &pipes[i].s);
    least_costs(n, m, pipes, answers);
    for (int k = 0; k < n; k++) printf("%lld%c", answers[k], k + 1 < n ? ' ' : '\n');
    free(pipes);
    free(answers);
    return 0;
}
