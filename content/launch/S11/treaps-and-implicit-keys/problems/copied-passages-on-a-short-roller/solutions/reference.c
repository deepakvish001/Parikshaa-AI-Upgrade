#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAXN 6000000
static int L[MAXN], R[MAXN], used = 0;
static long long S[MAXN], Sm[MAXN];
static char V[MAXN];
static unsigned long long seed = 88172645463325252ULL;

static int node(int left, int right, int value) {
    int u = ++used;
    L[u] = left;
    R[u] = right;
    V[u] = value;
    S[u] = S[left] + S[right] + 1;
    Sm[u] = Sm[left] + Sm[right] + value;
    return u;
}

static void split(int t, long long k, int* a, int* b) {
    if (k <= 0) { *a = 0; *b = t; return; }
    if (k >= S[t]) { *a = t; *b = 0; return; }
    int x, y;
    if (k <= S[L[t]]) {
        split(L[t], k, &x, &y);
        *a = x;
        *b = node(y, R[t], V[t]);
    } else {
        split(R[t], k - S[L[t]] - 1, &x, &y);
        *a = node(L[t], x, V[t]);
        *b = y;
    }
}

static int join(int a, int b) {
    if (!a) return b;
    if (!b) return a;
    seed ^= seed << 13; seed ^= seed >> 7; seed ^= seed << 17;
    if ((long long)(seed % (unsigned long long)(S[a] + S[b])) < S[a]) return node(L[a], join(R[a], b), V[a]);
    return node(join(a, L[b]), R[b], V[b]);
}

static int build(const int* values, int low, int high) {
    if (low >= high) return 0;
    int mid = (low + high) / 2;
    int left = build(values, low, mid);
    int right = build(values, mid + 1, high);
    return node(left, right, values[mid]);
}

static long long total(int t, long long l, long long r) {
    if (!t || r < 1 || l > S[t]) return 0;
    if (l <= 1 && r >= S[t]) return Sm[t];
    long long here = S[L[t]] + 1;
    long long own = (l <= here && here <= r) ? V[t] : 0;
    return total(L[t], l, r) + own + total(R[t], l - here, r - here);
}

/* Writes the answers in order and returns how many numbers it wrote. */
int wrapped_scroll(const int* a, int n, long long cap, long long (*ops)[4], int q, long long* answers) {
    int root = build(a, 0, n);
    int m = 0;
    for (int i = 0; i < q; i++) {
        long long l = ops[i][1], r = ops[i][2];
        if (ops[i][0] == 1) {
            int before, after, head, piece, spare;
            split(root, ops[i][3], &before, &after);
            split(root, r, &head, &spare);
            split(head, l - 1, &spare, &piece);
            root = join(join(before, piece), after);
            if (S[root] > cap) split(root, S[root] - cap, &spare, &root);
        } else {
            answers[m++] = total(root, l, r);
        }
    }
    return m;
}

int main(void) {
    int n;
    int q;
    long long cap;
    if (scanf("%d%d%lld", &n, &q, &cap) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) if (scanf("%d", &a[i]) != 1) return 0;
    const int arity[] = {0, 3, 2};
    long long (*ops)[4] = calloc(q, sizeof *ops);
    for (int i = 0; i < q; i++) {
        if (scanf("%lld", &ops[i][0]) != 1) return 0;
        for (int j = 1; j <= arity[ops[i][0]]; j++) if (scanf("%lld", &ops[i][j]) != 1) return 0;
    }
    long long* answers = (long long*)malloc((size_t)q * 1 * sizeof(long long));
    int m = wrapped_scroll(a, n, cap, ops, q, answers);
    for (int i = 0; i < m; i++) printf("%lld\n", answers[i]);
    return 0;
}
