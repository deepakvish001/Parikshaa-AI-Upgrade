#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int size_, total, joins, used, found;
static int (*work)[3];
static int *head, *link_, (*item)[2];  /* the tunnels of every block, as linked lists */
static int *up, *many, *hung;
static long long *tag;                 /* the meter of x is the sum of the tags from x up to its root */

static void put(int node, const int* t) {
    item[used][0] = t[0];
    item[used][1] = t[1];
    link_[used] = head[node];
    head[node] = used++;
}

static void spread(const int* t, int last) { /* open during work[t[2]..last-1] */
    int first = t[2] + size_;
    for (last += size_; first < last; first /= 2, last /= 2) {
        if (first & 1) put(first++, t);
        if (last & 1) put(--last, t);
    }
}

static int root(int x) {
    while (up[x] != x) x = up[x];
    return x;
}

static void visit(int node, int first, int width, long long* readings) {
    if (first >= total) return;
    int mark = joins;
    for (int i = head[node]; i >= 0; i = link_[i]) {
        int a = root(item[i][0]), b = root(item[i][1]);
        if (a == b) continue;
        if (many[a] > many[b]) {
            int s = a;
            a = b;
            b = s;
        }
        up[a] = b;
        many[b] += many[a];
        tag[a] -= tag[b];
        hung[joins++] = a;
    }
    if (width == 1) {
        int x = work[first][1];
        if (work[first][0] == 3) {
            tag[root(x)] += work[first][2];
        } else {
            long long meter = tag[x];
            while (up[x] != x) {
                x = up[x];
                meter += tag[x];
            }
            readings[found++] = meter;
        }
    } else {
        visit(2 * node, first, width / 2, readings);
        visit(2 * node + 1, first + width / 2, width / 2, readings);
    }
    while (joins > mark) {
        int a = hung[--joins], b = up[a];
        tag[a] += tag[b];
        many[b] -= many[a];
        up[a] = a;
    }
}

/* events[i] is {1, a, b}, {2, i, 0}, {3, c, g} or {4, c, 0}. Fills readings and returns how many there are. */
int gas_readings(int n, int q, const int (*events)[3], long long* readings) {
    work = malloc(q * sizeof(*work));
    for (int i = 0; i < q; i++) {
        if (events[i][0] >= 3) memcpy(work[total++], events[i], sizeof(*work));
    }
    size_ = 1;
    while (size_ < total) size_ *= 2;
    head = malloc(2 * size_ * sizeof(int));
    for (int i = 0; i < 2 * size_; i++) head[i] = -1;
    link_ = malloc((size_t)q * 34 * sizeof(int));
    item = malloc((size_t)q * 34 * sizeof(*item));
    int (*tunnels)[3] = malloc(q * sizeof(*tunnels));
    int opened = 0, now = 0;
    for (int i = 0; i < q; i++) {
        if (events[i][0] == 1) {
            tunnels[opened][0] = events[i][1];
            tunnels[opened][1] = events[i][2];
            tunnels[opened++][2] = now;
        } else if (events[i][0] == 2) {
            int* t = tunnels[events[i][1] - 1];
            spread(t, now);
            t[2] = -1;
        } else {
            now++;
        }
    }
    for (int i = 0; i < opened; i++) {
        if (tunnels[i][2] >= 0) spread(tunnels[i], now);
    }
    up = malloc((n + 1) * sizeof(int));
    many = malloc((n + 1) * sizeof(int));
    hung = malloc((n + 1) * sizeof(int));
    tag = calloc(n + 1, sizeof(long long));
    for (int i = 0; i <= n; i++) {
        up[i] = i;
        many[i] = 1;
    }
    visit(1, 0, size_, readings);
    free(work); free(head); free(link_); free(item); free(tunnels);
    free(up); free(many); free(hung); free(tag);
    return found;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int (*events)[3] = calloc(q, sizeof(*events));
    for (int i = 0; i < q; i++) {
        scanf("%d %d", &events[i][0], &events[i][1]);
        if (events[i][0] % 2 == 1) scanf("%d", &events[i][2]);
    }
    long long* readings = malloc(q * sizeof(long long));
    int count_ = gas_readings(n, q, (const int (*)[3])events, readings);
    for (int i = 0; i < count_; i++) printf("%lld\n", readings[i]);
    return 0;
}
