#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define ROOM (1 << 22)
static int L[ROOM], R[ROOM], on[ROOM], used;
static char mark[ROOM];

static int make_node(int length) {
    used++;
    on[used] = length;
    return used;
}

static void flip_range(int v, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) {
        mark[v] ^= 1;
        on[v] = hi - lo + 1 - on[v];
        return;
    }
    int mid = lo + (hi - lo) / 2;
    if (l <= mid) {
        if (!L[v]) L[v] = make_node(mid - lo + 1);
        flip_range(L[v], lo, mid, l, r);
    }
    if (r > mid) {
        if (!R[v]) R[v] = make_node(hi - mid);
        flip_range(R[v], mid + 1, hi, l, r);
    }
    int inside = (L[v] ? on[L[v]] : mid - lo + 1) + (R[v] ? on[R[v]] : hi - mid);
    on[v] = mark[v] ? hi - lo + 1 - inside : inside;
}

/* events[j] is {1, l, r} or {2, k, 0}. Writes the answers of type 2 events into out, returns how many. */
int kth_on_shelf(int n, int q, int (*events)[3], int* out) {
    int root = make_node(n), m = 0;
    for (int j = 0; j < q; j++) {
        int* e = events[j];
        if (e[0] == 1) {
            flip_range(root, 1, n, e[1], e[2]);
            continue;
        }
        int k = e[1], v = root, lo = 1, hi = n, turned = 0;
        if (k > on[root]) {
            out[m++] = -1;
            continue;
        }
        while (v && lo < hi) {
            turned ^= mark[v];
            int mid = lo + (hi - lo) / 2;
            int left = L[v] ? on[L[v]] : mid - lo + 1;
            if (turned) left = mid - lo + 1 - left;
            if (k <= left) {
                v = L[v];
                hi = mid;
            } else {
                k -= left;
                v = R[v];
                lo = mid + 1;
            }
        }
        out[m++] = lo + k - 1;
    }
    return m;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int (*events)[3] = malloc(q * sizeof *events);
    for (int j = 0; j < q; j++) {
        scanf("%d %d", &events[j][0], &events[j][1]);
        events[j][2] = 0;
        if (events[j][0] == 1) scanf("%d", &events[j][2]);
    }
    int* out = malloc(q * sizeof(int));
    int m = kth_on_shelf(n, q, events, out);
    for (int i = 0; i < m; i++) printf("%d\n", out[i]);
    return 0;
}
