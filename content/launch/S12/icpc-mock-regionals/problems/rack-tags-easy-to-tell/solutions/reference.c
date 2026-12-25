#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SIZE (1 << 17)

static void nearest(int n, int d, const int* a, int backwards, int* found) {
    static int tree[2 * SIZE];
    memset(tree, 0, sizeof(tree));
    for (int step = 1; step <= n; step++) {
        int i = backwards ? n - step : step - 1;
        int lo = a[i] - d > 1 ? a[i] - d : 1;
        int hi = a[i] + d < SIZE - 1 ? a[i] + d : SIZE - 1;
        int best = 0;
        for (lo += SIZE, hi += SIZE + 1; lo < hi; lo >>= 1, hi >>= 1) {
            if (lo & 1) {
                if (tree[lo] > best) best = tree[lo];
                lo++;
            }
            if (hi & 1) {
                --hi;
                if (tree[hi] > best) best = tree[hi];
            }
        }
        found[i] = best;
        for (int node = a[i] + SIZE; node > 0; node >>= 1) tree[node] = step;
    }
}
/* a has n tags; order k asks about positions l[k]..r[k] (from 1). Writes the q counts into out. */
void clear_tags(int n, int q, int d, const int* a, const int* l, const int* r, int* out) {
    static int left[40000], right[40000];
    static int head[40005], nxt[80005], first[80005], stop[80005], sign[80005];
    static int askHead[40005], askNext[40000], fenwick[40005];
    nearest(n, d, a, 0, left);
    nearest(n, d, a, 1, right);
    memset(head, -1, sizeof(head));
    memset(askHead, -1, sizeof(askHead));
    memset(fenwick, 0, sizeof(fenwick));
    int used = 0;
    for (int i = 1; i <= n; i++) {
        int low = left[i - 1];
        int high = right[i - 1] ? n + 1 - right[i - 1] : n + 1;
        int where[2] = {low + 1, i + 1};
        for (int side = 0; side < 2; side++) {
            first[used] = i;
            stop[used] = high;
            sign[used] = side == 0 ? 1 : -1;
            nxt[used] = head[where[side]];
            head[where[side]] = used++;
        }
    }
    for (int k = 0; k < q; k++) {
        askNext[k] = askHead[l[k]];
        askHead[l[k]] = k;
    }
    for (int start = 1; start <= n; start++) {
        for (int e = head[start]; e >= 0; e = nxt[e]) {
            for (int p = first[e]; p <= n; p += p & -p) fenwick[p] += sign[e];
            for (int p = stop[e]; p <= n; p += p & -p) fenwick[p] -= sign[e];
        }
        for (int k = askHead[start]; k >= 0; k = askNext[k]) {
            int total = 0;
            for (int p = r[k]; p > 0; p -= p & -p) total += fenwick[p];
            out[k] = total;
        }
    }
}

int main(void) {
    int n, q, d;
    if (scanf("%d %d %d", &n, &q, &d) != 3) return 0;
    static int a[40000], l[40000], r[40000], out[40000];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int k = 0; k < q; k++) scanf("%d %d", &l[k], &r[k]);
    clear_tags(n, q, d, a, l, r, out);
    for (int k = 0; k < q; k++) printf("%d ", out[k]);
    printf("\n");
    return 0;
}
