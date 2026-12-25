#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent_[30005];
static long long extra_[30005];
static int find_root(int x) {
    static int path[30005];
    int len = 0;
    while (parent_[x] != x) { path[len++] = x; x = parent_[x]; }
    long long total = 0;
    for (int i = len - 1; i >= 0; i--) {
        total += extra_[path[i]];
        extra_[path[i]] = total;
        parent_[path[i]] = x;
    }
    return x;
}
/* line i is kind[i], a[i], b[i] and w[i] for notes. Prints the output lines. */
void weigh_boxes(int n, int q, const int* kind, const int* a, const int* b, const int* w) {
    for (int i = 0; i <= n; i++) parent_[i] = i;
    int thrown = 0;
    for (int i = 0; i < q; i++) {
        int ra = find_root(a[i]), rb = find_root(b[i]);
        if (kind[i] == 2) {
            if (ra == rb) printf("%lld\n", extra_[b[i]] - extra_[a[i]]);
            else printf("?\n");
        } else if (ra == rb) {
            if (extra_[b[i]] - extra_[a[i]] != w[i]) thrown++;
        } else {
            parent_[rb] = ra;
            extra_[rb] = extra_[a[i]] + w[i] - extra_[b[i]];
        }
    }
    printf("%d\n", thrown);
}

int main(void) {
    static int kind[30005], a[30005], b[30005], w[30005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < q; i++) {
        scanf("%d %d %d", &kind[i], &a[i], &b[i]);
        if (kind[i] == 1) scanf("%d", &w[i]);
    }
    weigh_boxes(n, q, kind, a, b, w);
    return 0;
}
