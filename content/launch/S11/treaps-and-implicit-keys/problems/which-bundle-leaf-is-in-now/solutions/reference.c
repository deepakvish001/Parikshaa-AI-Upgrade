#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAXN 100005
static int L[MAXN], R[MAXN], S[MAXN], U[MAXN], path[MAXN];
static unsigned P[MAXN];
static char F[MAXN];

static void pull(int t) {
    int a = L[t], b = R[t];
    S[t] = S[a] + S[b] + 1;
    U[a] = t;
    U[b] = t;
}

static void flip(int t) {
    int keep = L[t];
    L[t] = R[t];
    R[t] = keep;
    F[t] = !F[t];
}

static void push(int t) {
    if (F[t]) {
        flip(L[t]);
        flip(R[t]);
        F[t] = 0;
    }
}

static int locate(int x, int* root) {
    int len = 0;
    for (int t = x; t; t = U[t]) path[len++] = t;
    *root = path[len - 1];
    while (len) push(path[--len]);
    int place = S[L[x]] + 1;
    for (int t = x; U[t]; t = U[t])
        if (R[U[t]] == t) place += S[L[U[t]]] + 1;
    return place;
}

static void split(int t, int k, int* a, int* b) {
    if (!t) { *a = 0; *b = 0; return; }
    push(t);
    int s = S[L[t]];
    if (k <= s) {
        *b = t;
        split(L[t], k, a, &L[t]);
    } else {
        *a = t;
        split(R[t], k - s - 1, &R[t], b);
    }
    pull(t);
}

static int join(int a, int b) {
    if (!a) return b;
    if (!b) return a;
    if (P[a] < P[b]) {
        push(a);
        R[a] = join(R[a], b);
        pull(a);
        return a;
    }
    push(b);
    L[b] = join(a, L[b]);
    pull(b);
    return b;
}

static int build(int n) {
    unsigned x = 2463534242u;
    int* st = (int*)malloc((n + 1) * sizeof(int));
    int top = 0;
    for (int i = 1; i <= n; i++) {
        x ^= x << 13; x ^= x >> 17; x ^= x << 5;
        P[i] = x;
        int last = 0;
        while (top > 0 && P[st[top - 1]] > P[i]) {
            last = st[--top];
            pull(last);
        }
        L[i] = last;
        if (top > 0) R[st[top - 1]] = i;
        st[top++] = i;
    }
    for (int j = top - 1; j >= 0; j--) pull(st[j]);
    int root = top ? st[0] : 0;
    free(st);
    return root;
}

/* Writes the answers in order and returns how many numbers it wrote. */
int bundle_places(int n, long long (*ops)[4], int q, long long* answers) {
    build(n);
    int m = 0;
    for (int i = 0; i < q; i++) {
        int kind = ops[i][0], x = ops[i][1];
        int root, other;
        int place = locate(x, &root);
        if (kind == 1) {
            if (place > 1) {
                int above, under;
                split(root, place - 1, &above, &under);
                U[above] = U[under] = 0;
            }
        } else if (kind == 2) {
            locate(ops[i][2], &other);
            if (other != root) {
                if (ops[i][3]) flip(root);
                int joined = join(other, root);
                U[joined] = 0;
            }
        } else if (kind == 3) {
            answers[m++] = place;
        } else {
            int second = locate(ops[i][2], &other);
            answers[m++] = other == root ? abs(place - second) - 1 : -1;
        }
    }
    return m;
}

int main(void) {
    int n;
    int q;
    if (scanf("%d%d", &n, &q) != 2) return 0;
    const int arity[] = {0, 1, 3, 1, 2};
    long long (*ops)[4] = calloc(q, sizeof *ops);
    for (int i = 0; i < q; i++) {
        if (scanf("%lld", &ops[i][0]) != 1) return 0;
        for (int j = 1; j <= arity[ops[i][0]]; j++) if (scanf("%lld", &ops[i][j]) != 1) return 0;
    }
    long long* answers = (long long*)malloc((size_t)q * 1 * sizeof(long long));
    int m = bundle_places(n, ops, q, answers);
    for (int i = 0; i < m; i++) printf("%lld\n", answers[i]);
    return 0;
}
