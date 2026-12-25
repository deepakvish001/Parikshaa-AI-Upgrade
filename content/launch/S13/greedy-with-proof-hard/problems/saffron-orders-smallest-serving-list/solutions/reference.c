#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define FAR (1LL << 40) /* slack of an order that is packed already */
static long long step_sum[131080], low[131080];
static int small[4][131080]; /* smallest waiting number, by packing time */
static const int* deadline;

static int earlier(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    if (deadline[x] != deadline[y]) return deadline[x] < deadline[y] ? -1 : 1;
    return x - y;
}

static void pull(int x) {
    long long right = step_sum[2 * x] + low[2 * x + 1];
    step_sum[x] = step_sum[2 * x] + step_sum[2 * x + 1];
    low[x] = low[2 * x] < right ? low[2 * x] : right;
}

static void change(int x, long long more) {
    step_sum[x] += more;
    low[x] += more;
    for (x /= 2; x > 0; x /= 2) pull(x);
}

static int smaller(int a, int b) { return a < b ? a : b; }

/* p and d are 0-based. Write the order numbers (from 1) to order and return 1, or return 0 if there is no list. */
int serving_list(int n, const int* p, const int* d, int* order) {
    int none = n + 1, size = 1, possible = 1;
    while (size < n + 1) size *= 2;
    int* queue = (int*)malloc(n * sizeof(int));
    int* place = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) queue[i] = i;
    deadline = d;
    qsort(queue, n, sizeof(int), earlier);
    for (int t = 1; t <= 3; t++)
        for (int x = 0; x < 2 * size; x++) small[t][x] = none;
    long long total = 0, now = 0;
    /* The slack of place x is the sum of step_sum over places 0..x minus the time of now. */
    for (int x = 0; x < n; x++) {
        int i = queue[x];
        total += p[i];
        if (total > d[i]) possible = 0;
        place[i] = x;
        step_sum[size + x] = low[size + x] = d[i] - (x ? d[queue[x - 1]] : 0) - p[i];
        small[p[i]][size + x] = i + 1;
    }
    for (int x = size - 1; x > 0; x--) {
        pull(x);
        for (int t = 1; t <= 3; t++) small[t][x] = smaller(small[t][2 * x], small[t][2 * x + 1]);
    }
    for (int round = 0; possible && round < n; round++) {
        int best = none;
        for (int t = 1; t <= 3; t++) {
            if (low[1] >= now + t) {
                best = smaller(best, small[t][1]);
                continue;
            }
            int x = 1;
            long long done = 0;
            while (x < size) {
                x *= 2;
                if (done + low[x] >= now + t) { /* the whole left half has enough slack */
                    done += step_sum[x];
                    best = smaller(best, small[t][x]);
                    x++;
                }
            }
            best = smaller(best, small[t][x]);
        }
        int i = best - 1, leaf = size + place[i];
        now += p[i];
        order[round] = best;
        small[p[i]][leaf] = none;
        for (int x = leaf / 2; x > 0; x /= 2) small[p[i]][x] = smaller(small[p[i]][2 * x], small[p[i]][2 * x + 1]);
        change(leaf, p[i] + FAR);
        change(leaf + 1, -FAR);
    }
    free(queue);
    free(place);
    return possible;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    int* d = (int*)malloc(n * sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &p[i], &d[i]);
    if (!serving_list(n, p, d, order)) {
        printf("-1\n");
    } else {
        for (int i = 0; i < n; i++) printf("%d%c", order[i], i + 1 < n ? ' ' : '\n');
    }
    free(p);
    free(d);
    free(order);
    return 0;
}
