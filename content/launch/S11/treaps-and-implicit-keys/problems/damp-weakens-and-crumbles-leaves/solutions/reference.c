#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAXN 100005
static int L[MAXN], R[MAXN], S[MAXN], V[MAXN], Mn[MAXN], D[MAXN];
static long long Sm[MAXN];
static unsigned P[MAXN];

static void pull(int t) {
    int a = L[t], b = R[t];
    S[t] = S[a] + S[b] + 1;
    int low = Mn[a] < Mn[b] ? Mn[a] : Mn[b];
    Mn[t] = low < V[t] ? low : V[t];
    Sm[t] = Sm[a] + Sm[b] + V[t];
}

static void hit(int t, int d) {
    if (!t) return;
    V[t] -= d;
    Mn[t] -= d;
    Sm[t] -= (long long)d * S[t];
    D[t] += d;
}

static void push(int t) {
    if (D[t]) {
        hit(L[t], D[t]);
        hit(R[t], D[t]);
        D[t] = 0;
    }
}

static void split(int t, int k, int* a, int* b);
static int join(int a, int b);

static int prune(int t) {
    if (!t || Mn[t] > 0) return t;
    push(t);
    L[t] = prune(L[t]);
    R[t] = prune(R[t]);
    if (V[t] <= 0) return join(L[t], R[t]);
    pull(t);
    return t;
}

static void cut(int root, long long l, long long r, int* head, int* mid, int* tail) {
    long long size = S[root], low = l - 1 < size ? l - 1 : size;
    long long high = r < size ? r : size;
    int rest;
    split(root, low, head, &rest);
    split(rest, high - low, mid, tail);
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
int damp_damage(const int* a, int n, long long (*ops)[4], int q, long long* answers) {
    for (int i = 0; i < n; i++) V[i + 1] = a[i];
    Mn[0] = 1000000000;
    int root = build(n);
    int used = n;
    unsigned seed = 77u;
    int m = 0;
    for (int i = 0; i < q; i++) {
        int kind = ops[i][0];
        int head, mid, tail, x, y;
        if (kind == 1) {
            cut(root, ops[i][1], ops[i][2], &head, &mid, &tail);
            int before = S[mid];
            hit(mid, ops[i][3]);
            mid = prune(mid);
            answers[m++] = before - S[mid];
            root = join(join(head, mid), tail);
        } else if (kind == 2) {
            cut(root, ops[i][1], ops[i][2], &head, &mid, &tail);
            int rest = join(head, tail);
            split(rest, ops[i][3] < S[rest] ? ops[i][3] : S[rest], &x, &y);
            root = join(join(x, mid), y);
        } else if (kind == 3) {
            used++;
            V[used] = Mn[used] = ops[i][2];
            Sm[used] = ops[i][2];
            S[used] = 1;
            seed ^= seed << 13; seed ^= seed >> 17; seed ^= seed << 5;
            P[used] = seed;
            split(root, ops[i][1] < S[root] ? ops[i][1] : S[root], &x, &y);
            root = join(join(x, used), y);
        } else {
            cut(root, ops[i][1], ops[i][2], &head, &mid, &tail);
            answers[m++] = Sm[mid];
            root = join(join(head, mid), tail);
        }
    }
    return m;
}

int main(void) {
    int n;
    int q;
    if (scanf("%d%d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) if (scanf("%d", &a[i]) != 1) return 0;
    const int arity[] = {0, 3, 3, 2, 2};
    long long (*ops)[4] = calloc(q, sizeof *ops);
    for (int i = 0; i < q; i++) {
        if (scanf("%lld", &ops[i][0]) != 1) return 0;
        for (int j = 1; j <= arity[ops[i][0]]; j++) if (scanf("%lld", &ops[i][j]) != 1) return 0;
    }
    long long* answers = (long long*)malloc((size_t)q * 1 * sizeof(long long));
    int m = damp_damage(a, n, ops, q, answers);
    for (int i = 0; i < m; i++) printf("%lld\n", answers[i]);
    return 0;
}
