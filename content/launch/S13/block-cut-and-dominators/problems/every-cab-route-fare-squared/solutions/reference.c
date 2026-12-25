#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

/* count, sum of lengths and sum of squares of a group of routes */
typedef struct {
    long long c, s, q;
} Group;

static Group shifted(Group g, long long d) {
    d %= M;
    Group r = {g.c, (g.s + d * g.c) % M, (g.q + 2 * d * g.s + d * d % M * g.c) % M};
    return r;
}

static Group plus_of(Group a, Group b) {
    Group r = {(a.c + b.c) % M, (a.s + b.s) % M, (a.q + b.q) % M};
    return r;
}

/* sum of (x + y)^2 for every x in one group and every y in the other */
static long long glue(Group a, Group b) {
    return (a.q * b.c + 2 * a.s * b.s + a.c * b.q) % M;
}

/* road i joins u[i] and v[i] and has length w[i]. Returns the sum modulo 998244353. */
long long total_fare(int n, int m, const int* u, const int* v, const int* w) {
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* near = (int*)malloc((2 * m + 1) * sizeof(int));
    int* len = (int*)malloc((2 * m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) {
        start[u[i]]++;
        start[v[i]]++;
    }
    for (int a = 1; a <= n + 1; a++) start[a] += start[a - 1];
    for (int i = 0; i < m; i++) {
        near[--start[u[i]]] = v[i];
        len[start[u[i]]] = w[i];
        near[--start[v[i]]] = u[i];
        len[start[v[i]]] = w[i];
    }
    int* pos = (int*)malloc((n + 2) * sizeof(int));
    memcpy(pos, start, (n + 2) * sizeof(int));
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* above = (int*)calloc(n + 1, sizeof(int));
    int* when = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    int* stack = (int*)malloc(n * sizeof(int));
    int seen = 1, top = 1;
    order[0] = stack[0] = 1;
    when[1] = 1;
    while (top > 0) {
        int a = stack[top - 1];
        if (pos[a] == start[a + 1]) {
            top--;
            continue;
        }
        int j = pos[a]++, x = near[j];
        if (when[x]) continue;
        order[seen++] = x;
        when[x] = seen;
        up[x] = a;
        above[x] = len[j];
        stack[top++] = x;
    }
    Group* group = (Group*)malloc((n + 1) * sizeof(Group));
    Group* parts = (Group*)malloc((n + 1) * sizeof(Group));
    char* on_ring = (char*)calloc(n + 1, 1); /* is the road to the parent on a ring? */
    Group none = {0, 0, 0}, alone = {1, 0, 0};
    for (int x = 1; x <= n; x++)
        for (int j = start[x]; j < start[x + 1]; j++)
            if (when[near[j]] < when[x] && near[j] != up[x]) /* this road closes a ring */
                for (int y = x; y != near[j]; y = up[y]) on_ring[y] = 1;
    long long total = 0;
    for (int i = n - 1; i >= 0; i--) {
        int a = order[i], made = 0;
        group[a] = alone;
        for (int j = start[a]; j < start[a + 1]; j++) {
            int x = near[j];
            if (when[x] < when[a] || up[x] == a) continue;
            long long all = len[j], p = len[j]; /* a ring whose top is a and whose last crossing is x */
            for (int y = x; y != a; y = up[y]) all += above[y];
            Group part = none, back = none, ahead = none;
            for (int y = x; y != a; y = up[y]) {
                Group one = shifted(group[y], p), two = shifted(group[y], all - p);
                total += glue(back, one) + glue(ahead, two);
                back = plus_of(back, shifted(group[y], M - p));
                ahead = plus_of(ahead, one);
                part = plus_of(part, plus_of(one, two));
                p += above[y];
            }
            parts[made++] = part;
        }
        for (int j = start[a]; j < start[a + 1]; j++) {
            int x = near[j];
            if (up[x] == a && !on_ring[x]) parts[made++] = shifted(group[x], len[j]);
        }
        for (int k = 0; k < made; k++) {
            total += glue(group[a], parts[k]);
            group[a] = plus_of(group[a], parts[k]);
        }
        total %= M;
    }
    free(start);
    free(near);
    free(len);
    free(pos);
    free(up);
    free(above);
    free(when);
    free(order);
    free(stack);
    free(group);
    free(parts);
    free(on_ring);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* w = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%lld\n", total_fare(n, m, u, v, w));
    free(u);
    free(v);
    free(w);
    return 0;
}
