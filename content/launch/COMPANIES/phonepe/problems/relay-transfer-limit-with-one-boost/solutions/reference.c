#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int N, K, B;
static int *first, *nxt_edge, *dist, *queue_;
static const int *target, *cap;

static int fewest(long long x) {
    for (int i = 0; i < 2 * N + 2; i++) dist[i] = -1;
    dist[2] = 0;
    queue_[0] = 2;
    int size = 1;
    for (int at = 0; at < size; at++) {
        int state = queue_[at], u = state >> 1, used = state & 1;
        if (u == N) return dist[state];
        if (dist[state] >= K) continue;
        for (int e = first[u]; e >= 0; e = nxt_edge[e]) {
            int s;
            if (cap[e] >= x) s = 2 * target[e] + used;
            else if (!used && (long long)cap[e] + B >= x) s = 2 * target[e] + 1;
            else continue;
            if (dist[s] < 0) {
                dist[s] = dist[state] + 1;
                queue_[size++] = s;
            }
        }
    }
    return -1;
}
/* Returns the amount and writes the number of links, or returns -1 when no route exists. */
long long largest_transfer(int n, int m, int k, int b, const int* from, const int* to, const int* limit, int* links) {
    N = n;
    K = k;
    B = b;
    target = to;
    cap = limit;
    first = (int*)malloc((n + 1) * sizeof(int));
    nxt_edge = (int*)malloc((m + 1) * sizeof(int));
    dist = (int*)malloc((2 * n + 2) * sizeof(int));
    queue_ = (int*)malloc((2 * n + 2) * sizeof(int));
    for (int i = 0; i <= n; i++) first[i] = -1;
    for (int i = 0; i < m; i++) {
        nxt_edge[i] = first[from[i]];
        first[from[i]] = i;
    }
    *links = fewest(1);
    if (*links < 0) return -1;
    long long low = 1, high = 2000000000LL;
    while (low < high) {
        long long mid = (low + high + 1) / 2;
        int found = fewest(mid);
        if (found < 0) {
            high = mid - 1;
        } else {
            low = mid;
            *links = found;
        }
    }
    return low;
}

int main(void) {
    int n, m, k, b;
    if (scanf("%d %d %d %d", &n, &m, &k, &b) != 4) return 0;
    int* a = (int*)malloc((3 * m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &a[i], &a[m + i], &a[2 * m + i]);
    int links;
    long long amount = largest_transfer(n, m, k, b, a, a + m, a + 2 * m, &links);
    if (amount < 0) printf("-1\n");
    else printf("%lld %d\n", amount, links);
    free(a);
    return 0;
}
