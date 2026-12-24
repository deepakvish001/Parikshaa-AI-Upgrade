#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int lf[400005], rt[400005], bs[400005], lz[400005];

static void fill_node(int node, int len, int is_free) {
    lf[node] = rt[node] = bs[node] = is_free ? len : 0;
    lz[node] = is_free;
}

static void push_down(int node, int lo, int mid, int hi) {
    if (lz[node] < 0) return;
    fill_node(2 * node, mid - lo + 1, lz[node]);
    fill_node(2 * node + 1, hi - mid, lz[node]);
    lz[node] = -1;
}

static void paint(int node, int lo, int hi, int a, int b, int is_free) {
    if (a <= lo && hi <= b) {
        fill_node(node, hi - lo + 1, is_free);
        return;
    }
    int mid = (lo + hi) / 2;
    push_down(node, lo, mid, hi);
    int x = 2 * node, y = x + 1;
    if (a <= mid) paint(x, lo, mid, a, b, is_free);
    if (b > mid) paint(y, mid + 1, hi, a, b, is_free);
    lf[node] = lf[x] < mid - lo + 1 ? lf[x] : lf[x] + lf[y];
    rt[node] = rt[y] < hi - mid ? rt[y] : rt[y] + rt[x];
    int top = bs[x] > bs[y] ? bs[x] : bs[y];
    bs[node] = rt[x] + lf[y] > top ? rt[x] + lf[y] : top;
}

static int first_fit(int node, int lo, int hi, int k) {
    if (lo == hi) return lo;
    int mid = (lo + hi) / 2;
    push_down(node, lo, mid, hi);
    if (bs[2 * node] >= k) return first_fit(2 * node, lo, mid, k);
    if (rt[2 * node] + lf[2 * node + 1] >= k) return mid - rt[2 * node] + 1;
    return first_fit(2 * node + 1, mid + 1, hi, k);
}

/* Handles one request on a row of n seats. For 'B' it returns the first seat or 0. */
int seat_request(int n, char kind, int x, int k) {
    if (kind == 'L') {
        paint(1, 1, n, x, x + k - 1, 1);
        return 0;
    }
    int seat = bs[1] >= k ? first_fit(1, 1, n, k) : 0;
    if (seat) paint(1, 1, n, seat, seat + k - 1, 0);
    return seat;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    fill_node(1, n, 1);
    for (int i = 0; i < q; i++) {
        char kind;
        int x = 0, k;
        scanf(" %c", &kind);
        if (kind == 'L') scanf("%d", &x);
        scanf("%d", &k);
        int seat = seat_request(n, kind, x, k);
        if (kind == 'B') printf("%d ", seat);
    }
    printf("\n");
    return 0;
}
