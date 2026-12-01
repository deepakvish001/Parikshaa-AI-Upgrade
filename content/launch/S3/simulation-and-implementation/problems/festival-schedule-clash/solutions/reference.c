#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A difference array of 1441 counters per hall. Start and end are inclusive; end < start splits
   the event at midnight. Clash blocks are maximal runs of minutes covered 2+ times, never
   wrapping past 23:59, printed by hall then start; then the busiest hall, smallest on a tie. */
#define DAY 1440
#define MAXH 1000
static int diffs[MAXH + 1][DAY + 1];
static char used[MAXH + 1];

static void cover(int *diff, int a, int b) {
    diff[a] += 1;
    diff[b + 1] -= 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        int h, sh, sm, eh, em;
        if (scanf("%d %d:%d %d:%d", &h, &sh, &sm, &eh, &em) != 5) return 0;
        int s = sh * 60 + sm, e = eh * 60 + em;
        used[h] = 1;
        if (s <= e) cover(diffs[h], s, e);
        else {
            cover(diffs[h], s, DAY - 1);
            cover(diffs[h], 0, e);
        }
    }
    char *out = malloc((size_t)(n + 2) * 24 + 64);
    char *blocks = malloc((size_t)(n + 2) * 24 + 64);
    size_t blen = 0;
    int count = 0, best_hall = 0, best_busy = -1;
    static int cnt[DAY];
    for (int h = 1; h <= MAXH; h++) {
        if (!used[h]) continue;
        int run = 0, busy = 0;
        for (int m = 0; m < DAY; m++) {
            run += diffs[h][m];
            cnt[m] = run;
            if (run > 0) busy++;
        }
        for (int m = 0; m < DAY; m++) {
            if (cnt[m] < 2) continue;
            int first = m;
            while (m + 1 < DAY && cnt[m + 1] >= 2) m++;
            blen += (size_t)sprintf(blocks + blen, "%d %02d:%02d %02d:%02d\n", h, first / 60, first % 60, m / 60, m % 60);
            count++;
        }
        if (busy > best_busy) {
            best_hall = h;
            best_busy = busy;
        }
    }
    size_t len = (size_t)sprintf(out, "%d\n", count);
    memcpy(out + len, blocks, blen);
    len += blen;
    len += (size_t)sprintf(out + len, "%d %d\n", best_hall, best_busy);
    fwrite(out, 1, len, stdout);
    return 0;
}
