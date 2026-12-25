#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int n_;
static long long (*tree)[4];
static unsigned* mark;     /* bit s is set when a piece starts at section s */
static unsigned* mark_up;  /* bit w is set when mark[w] is not 0 */

/* coal of section x up to hour T is A[x] * T + C[x]; four Fenwick trees keep the range sums of A and C */
static void add(int x, long long d, int hour) {
    long long e = -d * (hour - 1), dx = d * x, ex = e * x;
    for (; x <= n_; x += x & -x) {
        tree[x][0] += d;
        tree[x][1] += dx;
        tree[x][2] += e;
        tree[x][3] += ex;
    }
}

static long long up_to(int p, int hour) {
    long long s1 = 0, s2 = 0;
    for (int x = p; x > 0; x &= x - 1) {
        s1 += tree[x][0] * hour + tree[x][2];
        s2 += tree[x][1] * hour + tree[x][3];
    }
    return s1 * (p + 1) - s2;
}

/* the first section of the piece that holds section x */
static int piece_of(int x) {
    int w = x >> 5;
    unsigned m = mark[w] & (0xFFFFFFFFu >> (31 - (x & 31)));
    if (m == 0) {
        w--;
        int g = w >> 5;
        unsigned up = mark_up[g] & (0xFFFFFFFFu >> (31 - (w & 31)));
        while (up == 0) up = mark_up[--g];
        w = g * 32 + 31 - __builtin_clz(up);
        m = mark[w];
    }
    return w * 32 + 31 - __builtin_clz(m);
}

static void cut(int p, int* end, int* rate) {
    int s = piece_of(p);
    if (s == p) return;
    end[p] = end[s];
    rate[p] = rate[s];
    end[s] = p - 1;
    mark[p >> 5] |= 1u << (p & 31);
    mark_up[p >> 10] |= 1u << ((p >> 5) & 31);
}

/* commands[i - 1] = {l, r, v} of hour i, questions[j] = {l, r, a, b}. Fills answer[0..q-1]. */
void coal_dug(int n, int t, const int (*commands)[3], int q, const int (*questions)[4], long long* answer) {
    n_ = n;
    tree = calloc(n + 2, sizeof(*tree));
    mark = calloc((n >> 5) + 2, sizeof(unsigned));
    mark_up = calloc((n >> 10) + 2, sizeof(unsigned));
    int* end = calloc(n + 2, sizeof(int));
    int* rate = calloc(n + 2, sizeof(int));
    end[1] = n;
    mark[0] = 2;
    mark_up[0] = 1;
    /* half 2j is the end of question j, half 2j + 1 the hour before its start */
    int* head = malloc((t + 1) * sizeof(int));
    int* link = malloc(2 * q * sizeof(int));
    for (int i = 0; i <= t; i++) head[i] = -1;
    for (int j = 0; j < q; j++) {
        answer[j] = 0;
        link[2 * j] = head[questions[j][3]];
        head[questions[j][3]] = 2 * j;
        link[2 * j + 1] = head[questions[j][2] - 1];
        head[questions[j][2] - 1] = 2 * j + 1;
    }
    for (int hour = 1; hour <= t; hour++) {
        int l = commands[hour - 1][0], r = commands[hour - 1][1], v = commands[hour - 1][2];
        cut(l, end, rate);
        if (r < n) cut(r + 1, end, rate);
        for (int s = l; s <= r; s = end[s] + 1) {
            int change = v - rate[s];
            if (change != 0) {
                add(s, change, hour);
                add(end[s] + 1, -change, hour);
            }
            if (s != l) {
                mark[s >> 5] &= ~(1u << (s & 31));
                if (mark[s >> 5] == 0) mark_up[s >> 10] &= ~(1u << ((s >> 5) & 31));
            }
        }
        end[l] = r;
        rate[l] = v;
        for (int h = head[hour]; h >= 0; h = link[h]) {
            const int* ask = questions[h / 2];
            long long sum = up_to(ask[1], hour) - up_to(ask[0] - 1, hour);
            answer[h / 2] += h % 2 ? -sum : sum;
        }
    }
    free(tree); free(mark); free(mark_up); free(end); free(rate); free(head); free(link);
}

int main(void) {
    int n, t, q;
    if (scanf("%d %d %d", &n, &t, &q) != 3) return 0;
    int (*commands)[3] = malloc(t * sizeof(*commands));
    int (*questions)[4] = malloc(q * sizeof(*questions));
    for (int i = 0; i < t; i++) scanf("%d %d %d", &commands[i][0], &commands[i][1], &commands[i][2]);
    for (int j = 0; j < q; j++) scanf("%d %d %d %d", &questions[j][0], &questions[j][1], &questions[j][2], &questions[j][3]);
    long long* answer = malloc(q * sizeof(long long));
    coal_dug(n, t, (const int (*)[3])commands, q, (const int (*)[4])questions, answer);
    for (int j = 0; j < q; j++) printf("%lld\n", answer[j]);
    return 0;
}
