#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define INF 1000000000000000000LL

static long long ceil_div(long long x, long long y) {
    return x / y + (x % y > 0);
}

/* Any number of gangs, each costs fee more (all costs doubled). Write the cuts of one best plan, return the gangs. */
static int cheapest(const long long* total, int n, long long fee, int* cuts) {
    long long* best = (long long*)calloc(n + 1, sizeof(long long));
    long long* high = (long long*)calloc(n + 1, sizeof(long long));
    long long* since = (long long*)calloc(n + 2, sizeof(long long));
    int* back = (int*)calloc(n + 1, sizeof(int));
    int* hull = (int*)calloc(n + 2, sizeof(int));
    int* gangs = (int*)calloc(n + 1, sizeof(int));
    int head = 0, tail = 1;
    for (int v = 1; v <= n; v++) {
        long long x = total[v];
        while (head + 1 < tail && since[head + 1] <= x) head++;
        int u = hull[head];
        back[v] = u;
        gangs[v] = gangs[u] + 1;
        best[v] = best[u] + 2 * (x - total[u]) * (x - total[u]) + fee;
        high[v] = best[v] + 2 * x * x;
        long long t;
        while (1) {
            u = hull[tail - 1];
            t = ceil_div(high[v] - high[u], 4 * (x - total[u]));
            if (tail - 1 > head && t <= since[tail - 1]) tail--;
            else break;
        }
        hull[tail] = v;
        since[tail++] = t;
    }
    int used = gangs[n], v = n;
    for (int j = used; j >= 0; j--) {
        cuts[j] = v;
        v = back[v];
    }
    free(best);
    free(high);
    free(since);
    free(back);
    free(hull);
    free(gangs);
    return used;
}

/* Write the cuts of one best plan with exactly k gangs into plan. */
static void best_plan(const long long* total, int n, int k, int* plan) {
    int* few = (int*)malloc((n + 1) * sizeof(int));
    int* many = (int*)malloc((n + 1) * sizeof(int));
    long long lo = 0, hi = total[n] * total[n] / (k - 1) + 1;
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if (cheapest(total, n, 2 * mid + 1, few) <= k) hi = mid;
        else lo = mid + 1;
    }
    int used = cheapest(total, n, 2 * lo + 1, few), extra = 0, j = k;
    if (used < k) {
        extra = cheapest(total, n, 2 * lo - 1, many) - k;
        j = 0;
        while (few[j + 1] < many[j + 1 + extra]) j++;
    }
    for (int i = 0; i <= k; i++) plan[i] = i <= j ? few[i] : many[i + extra];
    free(few);
    free(many);
}

/* rows[s][v - cut[s - 1]]: least cost of s gangs on the first v trees, for v from cut[s - 1] to cut[s + 1] */
static long long** near_rows(const long long* total, int k, const int* cut) {
    long long** rows = (long long**)malloc((k + 1) * sizeof(long long*));
    rows[0] = (long long*)malloc((cut[1] + 1) * sizeof(long long));
    rows[0][0] = 0;
    for (int v = 1; v <= cut[1]; v++) rows[0][v] = INF;
    int* hull = (int*)malloc((cut[k] + 2) * sizeof(int));
    long long* high = (long long*)malloc((cut[k] + 2) * sizeof(long long));
    long long* since = (long long*)malloc((cut[k] + 2) * sizeof(long long));
    for (int s = 1; s <= k; s++) {
        const long long* before = rows[s - 1];
        int first = s >= 2 ? cut[s - 2] : 0, lo = cut[s - 1], hi = cut[s < k ? s + 1 : k];
        int head = 0, tail = 0, u = first;
        long long* row = (long long*)malloc((hi - lo + 1) * sizeof(long long));
        for (int v = lo; v <= hi; v++) {
            for (; u < v && u <= cut[s]; u++) {
                if (before[u - first] >= INF) continue;
                long long y = before[u - first] + total[u] * total[u], t = 0;
                while (tail > head) {
                    t = ceil_div(y - high[tail - 1], 2 * (total[u] - total[hull[tail - 1]]));
                    if (tail - 1 > head && t <= since[tail - 1]) tail--;
                    else break;
                }
                hull[tail] = u;
                high[tail] = y;
                since[tail++] = t;
            }
            while (head + 1 < tail && since[head + 1] <= total[v]) head++;
            row[v - lo] = INF;
            if (head < tail) {
                long long kilos = total[v] - total[hull[head]];
                row[v - lo] = before[hull[head] - first] + kilos * kilos;
            }
        }
        rows[s] = row;
    }
    free(hull);
    free(high);
    free(since);
    return rows;
}

/* Write the least total for a track after tree i into answer[i], for i = 1..n-1. */
void track_costs(int n, int k, const int* a, long long* answer) {
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    long long* turned = (long long*)calloc(n + 1, sizeof(long long));
    int* cut = (int*)malloc((k + 1) * sizeof(int));
    int* other = (int*)malloc((k + 1) * sizeof(int));
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + a[i];
    best_plan(total, n, k, cut);
    long long** front = near_rows(total, k, cut);
    for (int i = 0; i <= n; i++) turned[i] = total[n] - total[n - i];
    for (int s = 0; s <= k; s++) other[s] = n - cut[k - s];
    long long** back = near_rows(turned, k, other);
    for (int i = 0; i <= n; i++) answer[i] = INF;
    for (int s = 1; s < k; s++) {
        for (int v = cut[s - 1]; v <= cut[s + 1]; v++) {
            long long cost = front[s][v - cut[s - 1]] + back[k - s][cut[s + 1] - v];
            if (cost < answer[v]) answer[v] = cost;
        }
    }
    for (int s = 0; s <= k; s++) {
        free(front[s]);
        free(back[s]);
    }
    free(front);
    free(back);
    free(total);
    free(turned);
    free(cut);
    free(other);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    long long* answer = (long long*)malloc((n + 1) * sizeof(long long));
    track_costs(n, k, a, answer);
    for (int i = 1; i < n; i++) printf("%lld%c", answer[i], i + 1 < n ? ' ' : '\n');
    free(a);
    free(answer);
    return 0;
}
