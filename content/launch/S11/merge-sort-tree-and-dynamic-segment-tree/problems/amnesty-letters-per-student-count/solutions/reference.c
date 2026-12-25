#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int high[1 << 17], second_[1 << 17], ties[1 << 17], waiting[1 << 17];
static long long letters[1 << 17];
static const int* fine;

static int larger(int a, int b) { return a > b ? a : b; }

static void pull(int v) {
    int a = 2 * v, b = 2 * v + 1;
    letters[v] = letters[a] + letters[b];
    if (high[a] < high[b]) {
        a = 2 * v + 1;
        b = 2 * v;
    }
    high[v] = high[a];
    if (high[a] == high[b]) {
        ties[v] = ties[a] + ties[b];
        second_[v] = larger(second_[a], second_[b]);
    } else {
        ties[v] = ties[a];
        second_[v] = larger(second_[a], high[b]);
    }
}

static void cap_node(int v, int c, int k) {
    high[v] = c;
    letters[v] += (long long)k * ties[v];
    waiting[v] += k;
}

static void push_down(int v) {
    int old = larger(high[2 * v], high[2 * v + 1]);
    for (int child = 2 * v; child <= 2 * v + 1; child++)
        if (high[child] == old) cap_node(child, high[v], waiting[v]);
    waiting[v] = 0;
}

static void build(int v, int lo, int hi) {
    waiting[v] = 0;
    letters[v] = 0;
    if (lo == hi) {
        high[v] = fine[lo - 1];
        second_[v] = -1;
        ties[v] = 1;
        return;
    }
    int mid = (lo + hi) / 2;
    build(2 * v, lo, mid);
    build(2 * v + 1, mid + 1, hi);
    pull(v);
}

static void amnesty(int v, int lo, int hi, int l, int r, int c) {
    if (r < lo || hi < l || high[v] <= c) return;
    if (l <= lo && hi <= r && second_[v] < c) {
        cap_node(v, c, 1);
        return;
    }
    push_down(v);
    int mid = (lo + hi) / 2;
    amnesty(2 * v, lo, mid, l, r, c);
    amnesty(2 * v + 1, mid + 1, hi, l, r, c);
    pull(v);
}

static void renew(int v, int lo, int hi, int i, int f) {
    if (lo == hi) {
        high[v] = f;
        return;
    }
    push_down(v);
    int mid = (lo + hi) / 2;
    if (i <= mid) renew(2 * v, lo, mid, i, f);
    else renew(2 * v + 1, mid + 1, hi, i, f);
    pull(v);
}

static long long total(int v, int lo, int hi, int l, int r) {
    if (r < lo || hi < l) return 0;
    if (l <= lo && hi <= r) return letters[v];
    push_down(v);
    int mid = (lo + hi) / 2;
    return total(2 * v, lo, mid, l, r) + total(2 * v + 1, mid + 1, hi, l, r);
}

/* events[j] is {1, l, r, c}, {2, i, f, 0} or {3, l, r, 0}. Writes the answers of type 3 into out, returns how many. */
int letter_counts(int n, const int* fines, int q, int (*events)[4], long long* out) {
    int m = 0;
    fine = fines;
    build(1, 1, n);
    for (int j = 0; j < q; j++) {
        int* e = events[j];
        if (e[0] == 1) amnesty(1, 1, n, e[1], e[2], e[3]);
        else if (e[0] == 2) renew(1, 1, n, e[1], e[2]);
        else out[m++] = total(1, 1, n, e[1], e[2]);
    }
    return m;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* fines = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &fines[i]);
    int (*events)[4] = malloc(q * sizeof *events);
    for (int j = 0; j < q; j++) {
        scanf("%d %d %d", &events[j][0], &events[j][1], &events[j][2]);
        events[j][3] = 0;
        if (events[j][0] == 1) scanf("%d", &events[j][3]);
    }
    long long* out = malloc(q * sizeof(long long));
    int m = letter_counts(n, fines, q, events, out);
    for (int i = 0; i < m; i++) printf("%lld\n", out[i]);
    return 0;
}
