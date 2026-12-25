#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

typedef struct {
    long long w, s, q;
} State;

static long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

/* wire i joins bulbs u[i] and v[i], numbered from 1. */
int expected_bill(int n, const int* a, const int* u, const int* v) {
    int* head = (int*)malloc(n * sizeof(int));
    int* next = (int*)malloc(2 * n * sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    int* parent = (int*)malloc(n * sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) head[i] = -1;
    int k = 0;
    for (int i = 0; i < n - 1; i++) {
        int x = u[i] - 1, y = v[i] - 1;
        to[k] = y, next[k] = head[x], head[x] = k++;
        to[k] = x, next[k] = head[y], head[y] = k++;
    }
    parent[0] = -1;
    int size = 1;
    for (int i = 0; i < n; i++) {
        int at = order[i];
        for (int e = head[at]; e >= 0; e = next[e])
            if (to[e] != parent[at]) {
                parent[to[e]] = at;
                order[size++] = to[e];
            }
    }
    long long hundred = power(100, M - 2);
    State* off = (State*)malloc(n * sizeof(State));
    State* on = (State*)malloc(n * sizeof(State));
    for (int i = 0; i < n; i++) {
        long long p = a[i] * hundred % M;
        off[i].w = (1 - p + M) % M, off[i].s = 0, off[i].q = 0;
        on[i].w = on[i].s = on[i].q = p;
    }
    for (int i = n - 1; i > 0; i--) {
        int c = order[i], up = parent[c];
        State x = off[c], y = on[c];
        for (int joined = 0; joined < 2; joined++) {
            State* t = joined ? &on[up] : &off[up];
            long long W = (x.w + y.w) % M;
            long long S = (x.s + y.s - joined * y.w + M) % M;
            long long Q = (x.q + y.q - joined * ((2 * y.s - y.w + M) % M) + M) % M;
            long long w = t->w, s = t->s, q = t->q;
            t->w = w * W % M;
            t->s = (s * W + w * S) % M;
            t->q = (q * W + 2 * s % M * S + w * Q) % M;
        }
    }
    int answer = (int)((off[0].q + on[0].q) % M);
    free(head), free(next), free(to), free(parent), free(order), free(off), free(on);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* u = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%d\n", expected_bill(n, a, u, v));
    return 0;
}
