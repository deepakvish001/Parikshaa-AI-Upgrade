#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define HI 1000000000
static int L[1 << 20], R[1 << 20];
static long long num[1 << 20], dist[1 << 20];

/* events[k] is {1, x, w} or {2, a, b}. Writes the point and cost of every type 2 event, returns how many. */
int drop_boxes(int q, int (*events)[3], int* point, long long* cost) {
    int used = 1, m = 0;
    for (int k = 0; k < q; k++) {
        int* e = events[k];
        if (e[0] == 1) {
            int v = 1, lo = 0, hi = HI, x = e[1];
            long long w = e[2];
            while (1) {
                num[v] += w;
                dist[v] += w * x;
                if (lo == hi) break;
                int mid = lo + (hi - lo) / 2;
                if (x <= mid) {
                    if (!L[v]) L[v] = ++used;
                    v = L[v];
                    hi = mid;
                } else {
                    if (!R[v]) R[v] = ++used;
                    v = R[v];
                    lo = mid + 1;
                }
            }
            continue;
        }
        int a = e[1], b = e[2], p = a;
        long long total = num[1], whole = dist[1];
        if (total) {
            long long need = (total + 1) / 2;
            int v = 1, lo = 0, hi = HI;
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                if (num[L[v]] >= need) {
                    v = L[v];
                    hi = mid;
                } else {
                    need -= num[L[v]];
                    v = R[v];
                    lo = mid + 1;
                }
            }
            p = lo < a ? a : lo > b ? b : lo;
        }
        long long left = 0, left_sum = 0;
        for (int v = 1, lo = 0, hi = HI; v;) {
            if (p >= hi) {
                left += num[v];
                left_sum += dist[v];
                break;
            }
            int mid = lo + (hi - lo) / 2;
            if (p > mid) {
                left += num[L[v]];
                left_sum += dist[L[v]];
                v = R[v];
                lo = mid + 1;
            } else {
                v = L[v];
                hi = mid;
            }
        }
        point[m] = p;
        cost[m++] = p * left - left_sum + (whole - left_sum) - p * (total - left);
    }
    return m;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int (*events)[3] = malloc(q * sizeof *events);
    for (int k = 0; k < q; k++) scanf("%d %d %d", &events[k][0], &events[k][1], &events[k][2]);
    int* point = malloc(q * sizeof(int));
    long long* cost = malloc(q * sizeof(long long));
    int m = drop_boxes(q, events, point, cost);
    for (int i = 0; i < m; i++) printf("%d %lld\n", point[i], cost[i]);
    return 0;
}
