#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAXN 100005
static int L[MAXN], R[MAXN], S[MAXN], V[MAXN], M[MAXN];
static unsigned P[MAXN];
static char F[MAXN];

static void pull(int t) {
    int a = L[t], b = R[t];
    S[t] = S[a] + S[b] + 1;
    int best = M[a] > M[b] ? M[a] : M[b];
    M[t] = best > V[t] ? best : V[t];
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

static int thinner(int t, int h) {
    int skipped = 0;
    while (t) {
        push(t);
        if (M[L[t]] >= h) {
            t = L[t];
        } else if (V[t] >= h) {
            return skipped + S[L[t]];
        } else {
            skipped += S[L[t]] + 1;
            t = R[t];
        }
    }
    return skipped;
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
int slide_leaves(const int* a, int n, long long (*ops)[4], int q, long long* answers) {
    for (int i = 0; i < n; i++) V[i + 1] = a[i];
    int root = build(n);
    int used = n;
    unsigned seed = 77u;
    int m = 0;
    for (int i = 0; i < q; i++) {
        int kind = ops[i][0], x = ops[i][1];
        int head, rest, mid, tail;
        if (kind == 1) {
            split(root, x - 1, &head, &rest);
            split(rest, 1, &mid, &tail);
            int k = thinner(tail, V[mid]);
            int passed, far;
            split(tail, k, &passed, &far);
            root = join(join(head, passed), join(mid, far));
            answers[m++] = x + k;
        } else if (kind == 2) {
            split(root, x - 1, &head, &rest);
            split(rest, ops[i][2] - x + 1, &mid, &tail);
            flip(mid);
            root = join(join(head, mid), tail);
        } else if (kind == 3) {
            used++;
            V[used] = M[used] = ops[i][2];
            S[used] = 1;
            seed ^= seed << 13; seed ^= seed >> 17; seed ^= seed << 5;
            P[used] = seed;
            split(root, x, &head, &tail);
            root = join(join(head, used), tail);
        } else {
            split(root, x - 1, &head, &rest);
            split(rest, 1, &mid, &tail);
            answers[m++] = V[mid];
            root = join(head, join(mid, tail));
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
    const int arity[] = {0, 1, 2, 2, 1};
    long long (*ops)[4] = calloc(q, sizeof *ops);
    for (int i = 0; i < q; i++) {
        if (scanf("%lld", &ops[i][0]) != 1) return 0;
        for (int j = 1; j <= arity[ops[i][0]]; j++) if (scanf("%lld", &ops[i][j]) != 1) return 0;
    }
    long long* answers = (long long*)malloc((size_t)q * 1 * sizeof(long long));
    int m = slide_leaves(a, n, ops, q, answers);
    for (int i = 0; i < m; i++) printf("%lld\n", answers[i]);
    return 0;
}
