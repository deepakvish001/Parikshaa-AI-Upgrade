#include <stdio.h>

static int rain[200000];

/* One walk: cur_* is the streak we are in, best_* is the longest streak so far (the first one on a tie). */
void longest_rain(const int *rain, int n, int *best_len, int *best_start) {
    int bl = 0, bs = 0, cur_len = 0, cur_start = 0;
    for (int i = 0; i < n; i++) {
        if (rain[i] > 0) {
            if (cur_len == 0) cur_start = i + 1; /* a new streak starts on day i + 1 */
            cur_len++;
            if (cur_len > bl) {
                bl = cur_len;
                bs = cur_start;
            }
        } else {
            cur_len = 0;
        }
    }
    *best_len = bl;
    *best_start = bs;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &rain[i]);
        int best_len, best_start;
        longest_rain(rain, n, &best_len, &best_start);
        printf("%d %d\n", best_len, best_start);
    }
    return 0;
}
