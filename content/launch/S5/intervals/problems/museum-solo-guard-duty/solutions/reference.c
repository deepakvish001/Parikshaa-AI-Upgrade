#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int t, g;
} Event;

static int by_time(const void *x, const void *y) {
    const Event *a = (const Event *)x, *b = (const Event *)y;
    if (a->t != b->t) return a->t < b->t ? -1 : 1;
    return (a->g > b->g) - (a->g < b->g);
}

static Event ev[60005];
static long long solo[100001];

/* Sweep over arrivals (+g) and departures (-g); when exactly one guard is on duty, the sum
   of the numbers on duty is that guard. Writes {total, best guard or -1, its time, longest}. */
void solo_duty(const int *gs, const int *ls, const int *rs, int n, long long res[4]) {
    int m = 0;
    for (int k = 0; k < n; k++) {
        ev[m].t = ls[k]; ev[m].g = gs[k]; m++;
        ev[m].t = rs[k]; ev[m].g = -gs[k]; m++;
    }
    qsort(ev, m, sizeof(Event), by_time);
    for (int g = 0; g <= 100000; g++) solo[g] = 0;
    long long total = 0, longest = 0, run_len = 0, idsum = 0;
    int run_g = -1, count = 0, i = 0;
    while (i < m) {
        int t = ev[i].t;
        while (i < m && ev[i].t == t) {
            count += ev[i].g > 0 ? 1 : -1;
            idsum += ev[i].g;
            i++;
        }
        if (i == m) break;
        long long length = ev[i].t - t;
        if (count == 1) {
            int who = (int)idsum;
            total += length;
            solo[who] += length;
            if (run_g == who) run_len += length;
            else { run_g = who; run_len = length; }
            if (run_len > longest) longest = run_len;
        } else {
            run_g = -1; run_len = 0;
        }
    }
    long long best_g = -1, best = 0;
    for (int g = 1; g <= 100000; g++)
        if (solo[g] > best) { best = solo[g]; best_g = g; }
    res[0] = total; res[1] = best_g; res[2] = best; res[3] = longest;
}

static int G[30005], L[30005], R[30005];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int k = 0; k < n; k++) scanf("%d %d %d", &G[k], &L[k], &R[k]);
    long long res[4];
    solo_duty(G, L, R, n, res);
    printf("%lld %lld %lld %lld\n", res[0], res[1], res[2], res[3]);
    return 0;
}
