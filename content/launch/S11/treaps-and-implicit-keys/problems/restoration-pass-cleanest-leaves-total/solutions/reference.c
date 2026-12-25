#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAXN 100005
static int L[MAXN], R[MAXN], S[MAXN], V[MAXN], D[MAXN], moved[MAXN], count_moved;
static long long Sm[MAXN];
static unsigned P[MAXN];

static void pull(int t) {
    int a = L[t], b = R[t];
    S[t] = S[a] + S[b] + 1;
    Sm[t] = Sm[a] + Sm[b] + V[t];
}

static void hit(int t, int d) {
    if (!t) return;
    V[t] -= d;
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

static int join(int a, int b);

static void cutBelow(int t, int x, int* a, int* b) {
    if (!t) { *a = 0; *b = 0; return; }
    push(t);
    if (V[t] < x) {
        *a = t;
        cutBelow(R[t], x, &R[t], b);
    } else {
        *b = t;
        cutBelow(L[t], x, a, &L[t]);
    }
    pull(t);
}

static void gather(int t) {
    if (!t) return;
    push(t);
    gather(L[t]);
    moved[count_moved++] = t;
    gather(R[t]);
}

static int put(int root, int u) {
    L[u] = R[u] = 0;
    pull(u);
    int a, b;
    cutBelow(root, V[u], &a, &b);
    return join(join(a, u), b);
}

static int by_value(const void* x, const void* y) {
    return *(const int*)x - *(const int*)y;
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
int restore_leaves(const int* a, int n, long long (*ops)[4], int q, long long* answers) {
    for (int i = 0; i < n; i++) V[i + 1] = a[i];
    qsort(V + 1, n, sizeof(int), by_value);
    int root = build(n);
    int used = n;
    unsigned seed = 77u;
    int m = 0;
    for (int i = 0; i < q; i++) {
        int kind = ops[i][0], x = ops[i][1];
        if (kind == 1) {
            int low, rest, b1, b2;
            cutBelow(root, x, &low, &rest);
            cutBelow(rest, 2 * x, &b1, &b2);
            hit(b1, x);
            hit(b2, x);
            count_moved = 0;
            gather(b1);
            for (int j = 0; j < count_moved; j++) low = put(low, moved[j]);
            root = join(low, b2);
        } else if (kind == 2) {
            used++;
            V[used] = x;
            seed ^= seed << 13; seed ^= seed >> 17; seed ^= seed << 5;
            P[used] = seed;
            root = put(root, used);
        } else {
            int t = root;
            long long total = 0;
            while (x) {
                push(t);
                int left = L[t];
                if (x <= S[left]) {
                    t = left;
                } else {
                    total += Sm[left] + V[t];
                    x -= S[left] + 1;
                    t = R[t];
                }
            }
            answers[m++] = total;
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
    const int arity[] = {0, 1, 1, 1};
    long long (*ops)[4] = calloc(q, sizeof *ops);
    for (int i = 0; i < q; i++) {
        if (scanf("%lld", &ops[i][0]) != 1) return 0;
        for (int j = 1; j <= arity[ops[i][0]]; j++) if (scanf("%lld", &ops[i][j]) != 1) return 0;
    }
    long long* answers = (long long*)malloc((size_t)q * 1 * sizeof(long long));
    int m = restore_leaves(a, n, ops, q, answers);
    for (int i = 0; i < m; i++) printf("%lld\n", answers[i]);
    return 0;
}
