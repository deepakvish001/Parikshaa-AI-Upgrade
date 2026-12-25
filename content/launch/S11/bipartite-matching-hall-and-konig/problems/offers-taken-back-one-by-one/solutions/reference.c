#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int A_count, matched, top;
static int head[1005], role_of[1005], owner[1005], par[1005], st[2100];
static int nxt[30005], to[30005];
static char reached[1005], seen[1005];

static void augment(int y) {
    while (y >= 0) {
        int x = par[y], following = role_of[x];
        role_of[x] = y;
        owner[y] = x;
        y = following;
    }
}

static int step(int x, int y) {
    seen[y] = 1;
    par[y] = x;
    if (owner[y] < 0) {
        augment(y);
        return 1;
    }
    reached[owner[y]] = 1;
    st[top++] = owner[y];
    return 0;
}

static int grow(void) {
    while (top > 0) {
        int x = st[--top];
        for (int e = head[x]; e >= 0; e = nxt[e])
            if (!seen[to[e]] && step(x, to[e])) return 1;
    }
    return 0;
}

static void add_offer(int e, int x, int y) {
    to[e] = y;
    nxt[e] = head[x];
    head[x] = e;
    if (!reached[x] || seen[y]) return;
    top = 0;
    if (!step(x, y) && !grow()) return;
    matched++;
    memset(seen, 0, sizeof(seen));
    top = 0;
    for (int u = 0; u < A_count; u++) {
        reached[u] = role_of[u] < 0;
        if (reached[u]) st[top++] = u;
    }
    grow();
}
/* xs[i], ys[i] is offer i + 1; drops has q offer numbers. Fill out[0..q]. */
void roles_after_drops(int a, int b, int k, const int* xs, const int* ys, int q, const int* drops, int* out) {
    A_count = a;
    matched = 0;
    for (int i = 0; i < a; i++) {
        head[i] = -1;
        role_of[i] = -1;
        reached[i] = 1;
    }
    for (int i = 0; i < b; i++) owner[i] = -1;
    char* gone = (char*)calloc(k, 1);
    for (int i = 0; i < q; i++) gone[drops[i] - 1] = 1;
    for (int i = 0; i < k; i++)
        if (!gone[i]) add_offer(i, xs[i] - 1, ys[i] - 1);
    out[q] = matched;
    for (int i = q - 1; i >= 0; i--) {
        int e = drops[i] - 1;
        add_offer(e, xs[e] - 1, ys[e] - 1);
        out[i] = matched;
    }
    free(gone);
}

int main(void) {
    int a, b, k, q;
    if (scanf("%d %d %d %d", &a, &b, &k, &q) != 4) return 0;
    static int xs[30005], ys[30005], drops[30005], out[30005];
    for (int i = 0; i < k; i++) scanf("%d %d", &xs[i], &ys[i]);
    for (int i = 0; i < q; i++) scanf("%d", &drops[i]);
    roles_after_drops(a, b, k, xs, ys, q, drops, out);
    for (int i = 0; i <= q; i++) printf("%d ", out[i]);
    printf("\n");
    return 0;
}
