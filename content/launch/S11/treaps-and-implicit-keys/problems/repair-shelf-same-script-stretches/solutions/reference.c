#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAXN 200005
static int L[MAXN], R[MAXN], S[MAXN], used = 0;
static unsigned P[MAXN], seed = 2463534242u;
static long long W[MAXN], T[MAXN], M[MAXN], C[MAXN];

static int node(long long width, long long script) {
    int u = ++used;
    seed ^= seed << 13; seed ^= seed >> 17; seed ^= seed << 5;
    P[u] = seed;
    W[u] = T[u] = M[u] = width;
    C[u] = script;
    S[u] = 1;
    return u;
}

static void pull(int t) {
    int a = L[t], b = R[t];
    T[t] = T[a] + T[b] + W[t];
    S[t] = S[a] + S[b] + 1;
    long long best = M[a] > M[b] ? M[a] : M[b];
    M[t] = best > W[t] ? best : W[t];
}

static int join(int a, int b) {
    if (!a) return b;
    if (!b) return a;
    if (P[a] < P[b]) {
        R[a] = join(R[a], b);
        pull(a);
        return a;
    }
    L[b] = join(a, L[b]);
    pull(b);
    return b;
}

static void split(int t, long long k, int* a, int* b) {
    if (!t) { *a = 0; *b = 0; return; }
    long long before = T[L[t]];
    if (k <= before) {
        *b = t;
        split(L[t], k, a, &L[t]);
    } else if (k >= before + W[t]) {
        *a = t;
        split(R[t], k - before - W[t], &R[t], b);
    } else {
        int u = node(W[t] - (k - before), C[t]);
        W[t] = k - before;
        *b = join(u, R[t]);
        R[t] = 0;
        *a = t;
    }
    pull(t);
}

static int glue(int a, int b) {
    if (!a || !b) return join(a, b);
    int last = a, head = b;
    while (R[last]) last = R[last];
    while (L[head]) head = L[head];
    if (C[last] != C[head]) return join(a, b);
    long long add = W[head], total = W[last] + add;
    int gone;
    split(b, add, &gone, &b);
    for (int t = a; t; t = R[t]) {
        T[t] += add;
        if (total > M[t]) M[t] = total;
    }
    W[last] = total;
    return join(a, b);
}

/* Writes the answers in order and returns how many numbers it wrote. */
int script_stretches(long long (*ops)[4], int q, long long* answers) {
    int root = 0;
    int m = 0;
    for (int i = 0; i < q; i++) {
        int a, b, c, rest;
        if (ops[i][0] == 1) {
            split(root, ops[i][1], &a, &b);
            int u = node(ops[i][2], ops[i][3]);
            root = glue(glue(a, u), b);
        } else {
            split(root, ops[i][1] - 1, &a, &rest);
            split(rest, ops[i][2] - ops[i][1] + 1, &b, &c);
            root = glue(a, c);
        }
        answers[m++] = M[root];
        answers[m++] = S[root];
    }
    return m;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    const int arity[] = {0, 3, 2};
    long long (*ops)[4] = calloc(q, sizeof *ops);
    for (int i = 0; i < q; i++) {
        if (scanf("%lld", &ops[i][0]) != 1) return 0;
        for (int j = 1; j <= arity[ops[i][0]]; j++) if (scanf("%lld", &ops[i][j]) != 1) return 0;
    }
    long long* answers = (long long*)malloc((size_t)q * 2 * sizeof(long long));
    int m = script_stretches(ops, q, answers);
    for (int i = 0; i < m; i += 2) printf("%lld %lld\n", answers[i], answers[i + 1]);
    return 0;
}
