#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAXN 100005
static int L[MAXN], R[MAXN], S[MAXN], V[MAXN], Sum[MAXN], Lo[MAXN], Hi[MAXN], Lo2[MAXN], Hi2[MAXN];
static unsigned P[MAXN];
static char Fr[MAXN], Fi[MAXN];

static int low_of(int x, int y) { return x < y ? x : y; }
static int high_of(int x, int y) { return x > y ? x : y; }

static void pull(int t) {
    int a = L[t], b = R[t], v = V[t];
    S[t] = S[a] + S[b] + 1;
    Sum[t] = Sum[a] + v + Sum[b];
    int x = Sum[a] + v, y = Sum[b] + v;
    Lo[t] = low_of(Lo[a], x + Lo[b]);
    Hi[t] = high_of(Hi[a], x + Hi[b]);
    Lo2[t] = low_of(Lo2[b], y + Lo2[a]);
    Hi2[t] = high_of(Hi2[b], y + Hi2[a]);
}

static void apply_(int t, int rev, int inv) {
    if (!t) return;
    int k;
    if (rev) {
        k = L[t]; L[t] = R[t]; R[t] = k;
        k = Lo[t]; Lo[t] = Lo2[t]; Lo2[t] = k;
        k = Hi[t]; Hi[t] = Hi2[t]; Hi2[t] = k;
        Fr[t] = !Fr[t];
    }
    if (inv) {
        V[t] = -V[t];
        Sum[t] = -Sum[t];
        k = Lo[t]; Lo[t] = -Hi[t]; Hi[t] = -k;
        k = Lo2[t]; Lo2[t] = -Hi2[t]; Hi2[t] = -k;
        Fi[t] = !Fi[t];
    }
}

static void push(int t) {
    if (Fr[t] || Fi[t]) {
        apply_(L[t], Fr[t], Fi[t]);
        apply_(R[t], Fr[t], Fi[t]);
        Fr[t] = Fi[t] = 0;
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
int pairing_repairs(const char* a, int n, long long (*ops)[4], int q, long long* answers) {
    for (int i = 0; i < n; i++) V[i + 1] = a[i] == '(' ? 1 : -1;
    int root = build(n);
    int m = 0;
    for (int i = 0; i < q; i++) {
        int kind = ops[i][0], l = ops[i][1], r = ops[i][2];
        int head, rest, mid, tail;
        split(root, l - 1, &head, &rest);
        split(rest, r - l + 1, &mid, &tail);
        if (kind == 2) {
            int x, y;
            split(join(head, tail), ops[i][3], &x, &y);
            root = join(join(x, mid), y);
            continue;
        }
        if (kind == 1) apply_(mid, 1, 1);
        else if (kind == 3) apply_(mid, 0, 1);
        else if (S[mid] % 2) answers[m++] = -1;
        else {
            int closing = -Lo[mid], opening = Sum[mid] + closing;
            answers[m++] = (closing + 1) / 2 + (opening + 1) / 2;
        }
        root = join(join(head, mid), tail);
    }
    return m;
}

int main(void) {
    int n;
    int q;
    if (scanf("%d%d", &n, &q) != 2) return 0;
    char* a = (char*)malloc(n + 2);
    if (scanf("%s", a) != 1) return 0;
    const int arity[] = {0, 2, 3, 2, 2};
    long long (*ops)[4] = calloc(q, sizeof *ops);
    for (int i = 0; i < q; i++) {
        if (scanf("%lld", &ops[i][0]) != 1) return 0;
        for (int j = 1; j <= arity[ops[i][0]]; j++) if (scanf("%lld", &ops[i][j]) != 1) return 0;
    }
    long long* answers = (long long*)malloc((size_t)q * 1 * sizeof(long long));
    int m = pairing_repairs(a, n, ops, q, answers);
    for (int i = 0; i < m; i++) printf("%lld\n", answers[i]);
    return 0;
}
