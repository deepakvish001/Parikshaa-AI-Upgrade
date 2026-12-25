#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAXN 100005
static int L[MAXN], R[MAXN], S[MAXN], V[MAXN];
static unsigned P[MAXN];
static long long A[MAXN];
static char F[MAXN];

static void pull(int t) {
    int a = L[t], b = R[t], s = S[a];
    long long m = V[t] - A[b];
    A[t] = A[a] + (s % 2 ? -m : m);
    S[t] = s + S[b] + 1;
}

static void flip(int t) {
    int keep = L[t];
    L[t] = R[t];
    R[t] = keep;
    F[t] = !F[t];
    if (S[t] % 2 == 0) A[t] = -A[t];
}

static void push(int t) {
    if (F[t]) {
        flip(L[t]);
        flip(R[t]);
        F[t] = 0;
    }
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
int alternating_readings(const int* a, int n, long long (*ops)[4], int q, long long* answers) {
    for (int i = 0; i < n; i++) V[i + 1] = a[i];
    int root = build(n);
    int m = 0;
    for (int i = 0; i < q; i++) {
        int kind = ops[i][0], l = ops[i][1], r = ops[i][2];
        int head, rest, mid, tail;
        split(root, l - 1, &head, &rest);
        split(rest, r - l + 1, &mid, &tail);
        if (kind == 1) {
            int x, y;
            split(join(head, tail), ops[i][3], &x, &y);
            root = join(join(x, mid), y);
            continue;
        }
        if (kind == 2) flip(mid);
        else answers[m++] = A[mid];
        root = join(join(head, mid), tail);
    }
    return m;
}

int main(void) {
    int n;
    int q;
    if (scanf("%d%d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) if (scanf("%d", &a[i]) != 1) return 0;
    const int arity[] = {0, 3, 2, 2};
    long long (*ops)[4] = calloc(q, sizeof *ops);
    for (int i = 0; i < q; i++) {
        if (scanf("%lld", &ops[i][0]) != 1) return 0;
        for (int j = 1; j <= arity[ops[i][0]]; j++) if (scanf("%lld", &ops[i][j]) != 1) return 0;
    }
    long long* answers = (long long*)malloc((size_t)q * 1 * sizeof(long long));
    int m = alternating_readings(a, n, ops, q, answers);
    for (int i = 0; i < m; i++) printf("%lld\n", answers[i]);
    return 0;
}
