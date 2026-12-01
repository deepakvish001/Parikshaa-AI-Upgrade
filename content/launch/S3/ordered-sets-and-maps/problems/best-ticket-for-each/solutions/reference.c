#include <stdio.h>
#include <stdlib.h>

/* C has no sorted set. Sort the rooms once by (price, -number): slot k holds room ord[k]. A
   Fenwick tree marks the open slots. The open room with the largest price <= b, and the
   smallest number on a tie, is the last open slot among the slots with price <= b. */
#define MAXN 50000
static int p[MAXN], c[MAXN], b[MAXN], s[MAXN], ord[MAXN], slotOf[MAXN], bySeats[MAXN], fam[MAXN],
    ans[MAXN], tree[MAXN + 1];
static int n, m;

static char buf[1 << 21];
static size_t len, at;

static int read_int(void) {
    while (at < len && (buf[at] < '0' || buf[at] > '9')) at++;
    int v = 0;
    while (at < len && buf[at] >= '0' && buf[at] <= '9') v = v * 10 + (buf[at++] - '0');
    return v;
}

static int by_price(const void *x, const void *y) {
    int a = *(const int *)x, d = *(const int *)y;
    if (p[a] != p[d]) return p[a] < p[d] ? -1 : 1;
    return d - a; /* larger number first, so the smallest number is the last of its price */
}

static int by_seats(const void *x, const void *y) {
    int a = *(const int *)x, d = *(const int *)y;
    if (c[a] != c[d]) return c[a] > c[d] ? -1 : 1;
    return a - d;
}

static int by_family(const void *x, const void *y) {
    int a = *(const int *)x, d = *(const int *)y;
    if (s[a] != s[d]) return s[a] > s[d] ? -1 : 1;
    return a - d;
}

int main(void) {
    len = fread(buf, 1, sizeof(buf), stdin);
    n = read_int();
    m = read_int();
    for (int i = 0; i < n; i++) {
        p[i] = read_int();
        c[i] = read_int();
        ord[i] = bySeats[i] = i;
    }
    for (int j = 0; j < m; j++) {
        b[j] = read_int();
        s[j] = read_int();
        fam[j] = j;
    }
    qsort(ord, n, sizeof(int), by_price);
    qsort(bySeats, n, sizeof(int), by_seats);
    qsort(fam, m, sizeof(int), by_family);
    for (int k = 0; k < n; k++) slotOf[ord[k]] = k;
    int top = 1;
    while (top * 2 <= n) top *= 2;
    int nxt = 0;
    for (int t = 0; t < m; t++) {
        int j = fam[t];
        while (nxt < n && c[bySeats[nxt]] >= s[j]) {
            for (int k = slotOf[bySeats[nxt]] + 1; k <= n; k += k & -k) tree[k]++;
            nxt++;
        }
        int lo = 0, hi = n; /* cut = number of slots with price <= b[j] */
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (p[ord[mid]] <= b[j]) lo = mid + 1;
            else hi = mid;
        }
        int have = 0;
        for (int k = lo; k > 0; k -= k & -k) have += tree[k];
        if (have == 0) {
            ans[j] = -1;
            continue;
        }
        int pos = 0, r = have;
        for (int step = top; step > 0; step >>= 1)
            if (pos + step <= n && tree[pos + step] < r) {
                pos += step;
                r -= tree[pos];
            }
        for (int k = pos + 1; k <= n; k += k & -k) tree[k]--;
        ans[j] = ord[pos] + 1;
    }
    char *out = malloc((size_t)m * 8 + 16), *w = out;
    for (int j = 0; j < m; j++) w += sprintf(w, "%d\n", ans[j]);
    fwrite(out, 1, (size_t)(w - out), stdout);
    free(out);
    return 0;
}
