#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int nx[200005][26], link_[200005], len_[200005], root_[200005], count_[200005], order_[200005], bucket_[100005];
static int lc[100005], rc[100005], born_[100005], buf[100005], filled;
static unsigned prio[100005];

/* sum of min(gap, L) for L in low+1 .. high */
static long long part(long long gap, long long low, long long high) {
    long long mid = gap > low ? gap : low;
    if (mid > high) mid = high;
    return (mid * (mid + 1) - low * (low + 1)) / 2 + gap * (high - mid);
}

/* splits treap t into keys below x and keys above x */
static void split(int t, int x, int* low, int* high) {
    if (t < 0) { *low = *high = -1; return; }
    if (t < x) { *low = t; split(rc[t], x, &rc[t], high); }
    else { *high = t; split(lc[t], x, low, &lc[t]); }
}

static int insert(int t, int x) {
    if (t < 0) return x;
    if (prio[x] > prio[t]) { split(t, x, &lc[x], &rc[x]); return x; }
    if (x < t) lc[t] = insert(lc[t], x);
    else rc[t] = insert(rc[t], x);
    return t;
}

static void collect(int t) {
    if (t < 0) return;
    collect(lc[t]);
    buf[filled++] = t;
    collect(rc[t]);
}
long long total_airtime(const char* s) {
    int n = strlen(s), total = 1, last = 0;
    unsigned seed = 2463534242u;
    link_[0] = -1;
    root_[0] = -1;
    for (int i = 0; i < n; i++) {
        seed ^= seed << 13;
        seed ^= seed >> 17;
        seed ^= seed << 5;
        prio[i] = seed;
        lc[i] = rc[i] = -1;
        int c = s[i] - 'a', cur = total++, p = last;
        len_[cur] = i + 1;
        root_[cur] = i;
        count_[cur] = 1;
        while (p >= 0 && !nx[p][c]) { nx[p][c] = cur; p = link_[p]; }
        if (p < 0) link_[cur] = 0;
        else {
            int q = nx[p][c];
            if (len_[q] == len_[p] + 1) link_[cur] = q;
            else {
                int clone = total++;
                memcpy(nx[clone], nx[q], sizeof(nx[q]));
                link_[clone] = link_[q];
                len_[clone] = len_[p] + 1;
                root_[clone] = -1;
                while (p >= 0 && nx[p][c] == q) { nx[p][c] = clone; p = link_[p]; }
                link_[q] = clone;
                link_[cur] = clone;
            }
        }
        last = cur;
    }
    for (int v = 0; v < total; v++) bucket_[len_[v]]++;
    for (int i = 1; i <= n; i++) bucket_[i] += bucket_[i - 1];
    for (int v = 0; v < total; v++) order_[--bucket_[len_[v]]] = v;
    long long sum = 0;
    for (int k = total - 1; k > 0; k--) {
        int v = order_[k], p = link_[v];
        long long high = len_[p];
        sum += ((long long)len_[v] * (len_[v] + 1) - high * (high + 1)) / 2;
        int big = root_[p], small = root_[v], big_count = count_[p], small_count = count_[v];
        if (big_count < small_count) { int t = big; big = small; small = t; }
        filled = 0;
        collect(small);
        for (int j = 1; j < filled; j++) sum += part(buf[j] - buf[j - 1], high, born_[buf[j - 1]]);
        for (int j = 0; j < filled; j++) {
            int x = buf[j], left = -1, right = -1;
            for (int t = big; t >= 0;) {
                if (t < x) { left = t; t = rc[t]; }
                else { right = t; t = lc[t]; }
            }
            if (left >= 0) {
                if (right >= 0) sum += part(right - left, high, born_[left]);
                born_[left] = high;
            }
            if (right >= 0) born_[x] = high;
            lc[x] = rc[x] = -1;
            big = insert(big, x);
        }
        root_[p] = big;
        count_[p] = big_count + small_count;
    }
    filled = 0;
    collect(root_[0]);
    for (int j = 1; j < filled; j++) sum += part(buf[j] - buf[j - 1], 0, born_[buf[j - 1]]);
    return sum;
}

int main(void) {
    static char s[100005];
    if (scanf("%100000s", s) != 1) return 0;
    printf("%lld\n", total_airtime(s));
    return 0;
}
