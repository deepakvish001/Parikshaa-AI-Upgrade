#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int hg[60005], he[60005], hi[60005], hs;
static int better(int x, int y) { return hg[x] != hg[y] ? hg[x] > hg[y] : he[x] < he[y]; }
static void swp(int x, int y) {
    int t = hg[x]; hg[x] = hg[y]; hg[y] = t;
    t = he[x]; he[x] = he[y]; he[y] = t;
    t = hi[x]; hi[x] = hi[y]; hi[y] = t;
}
static void push(int g, int e, int i) {
    int c = hs++;
    hg[c] = g; he[c] = e; hi[c] = i;
    while (c && better(c, (c - 1) / 2)) { swp(c, (c - 1) / 2); c = (c - 1) / 2; }
}
static void pop(void) {
    hs--;
    swp(0, hs);
    int c = 0;
    for (;;) {
        int b = c, l = 2 * c + 1;
        if (l < hs && better(l, b)) b = l;
        if (l + 1 < hs && better(l + 1, b)) b = l + 1;
        if (b == c) return;
        swp(b, c);
        c = b;
    }
}
/* Writes the k grades of the best choice into row and returns k, or returns 0 when it is not possible. */
int best_row(int n, int k, const int* a, const int* d, int* row) {
    int* chain = (int*)calloc(n, sizeof(int));
    int* after = (int*)calloc(n + 1, sizeof(int));
    for (int i = n - 1; i >= 0; i--) {
        chain[i] = 1 + after[i + d[i] < n ? i + d[i] : n];
        after[i] = chain[i] > after[i + 1] ? chain[i] : after[i + 1];
    }
    if (after[0] < k) return 0;
    int* head = (int*)malloc((k + 1) * sizeof(int));
    int* next = (int*)malloc(n * sizeof(int));
    for (int r = 0; r <= k; r++) head[r] = -1;
    for (int i = 0; i < n; i++) {
        int r = chain[i] < k ? chain[i] : k;
        next[i] = head[r];
        head[r] = i;
    }
    int start = 0;
    hs = 0;
    for (int need = k; need >= 1; need--) {
        for (int i = head[need]; i >= 0; i = next[i]) push(a[i], i + d[i], i);
        while (hi[0] < start) pop();
        row[k - need] = hg[0];
        start = he[0];
        pop();
    }
    return k;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* d = (int*)malloc(n * sizeof(int));
    int* row = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    int got = best_row(n, k, a, d, row);
    if (got == 0) printf("-1");
    for (int i = 0; i < got; i++) printf(i ? " %d" : "%d", row[i]);
    printf("\n");
    return 0;
}
